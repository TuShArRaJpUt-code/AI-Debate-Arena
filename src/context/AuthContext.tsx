'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, isMockFirebase, MockFirebaseService, MockUser, GoogleAuthProvider, signInWithPopup, signOut } from '../lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface AuthContextType {
  user: { uid: string; displayName: string; email: string; photoURL: string } | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginAsGuest: (username?: string) => void;
  logout: () => Promise<void>;
  isMock: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isMockFirebase) {
      const mockUser = MockFirebaseService.getMockUser();
      setUser(mockUser);
      setLoading(false);
      return;
    }

    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'Anonymous Player',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${firebaseUser.uid}`,
        });
      } else {
        // Check if there is a guest user saved
        const mockUser = MockFirebaseService.getMockUser();
        setUser(mockUser);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    if (isMockFirebase || !auth) {
      // Simulate Google Login in mock mode
      const randomId = Math.random().toString(36).substring(2, 9);
      const mockGoogleUser: MockUser = {
        uid: `g-${randomId}`,
        displayName: 'DeepMind Dev',
        email: 'dev@deepmind.ai',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=deepmind',
      };
      MockFirebaseService.setMockUser(mockGoogleUser);
      setUser(mockGoogleUser);
      return;
    }

    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user) {
        setUser({
          uid: result.user.uid,
          displayName: result.user.displayName || 'Arena Champion',
          email: result.user.email || '',
          photoURL: result.user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${result.user.uid}`,
        });
      }
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  };

  const loginAsGuest = (username?: string) => {
    const defaultName = username || `Guest_${Math.floor(1000 + Math.random() * 9000)}`;
    const guestUser: MockUser = {
      uid: `guest-${Math.random().toString(36).substring(2, 9)}`,
      displayName: defaultName,
      email: 'guest@debatearena.ai',
      photoURL: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${defaultName}`,
    };
    MockFirebaseService.setMockUser(guestUser);
    setUser(guestUser);
  };

  const logout = async () => {
    if (isMockFirebase || !auth) {
      MockFirebaseService.setMockUser(null);
      setUser(null);
      return;
    }

    try {
      await signOut(auth);
      MockFirebaseService.setMockUser(null);
      setUser(null);
    } catch (error) {
      console.error('Sign-Out Error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, loginAsGuest, logout, isMock: isMockFirebase }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
