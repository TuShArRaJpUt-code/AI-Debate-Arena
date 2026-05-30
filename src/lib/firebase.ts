import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Check if credentials are mock or missing
export const isMockFirebase = 
  !process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY === 'mock-api-key';

let app;
let auth: any = null;
let db: any = null;

if (!isMockFirebase) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log('Firebase successfully initialized in production cloud mode.');
  } catch (error) {
    console.error('Firebase initialization failed, falling back to Mock Mode:', error);
  }
} else {
  console.log('Firebase running in local Mock Mode. Data will persist in LocalStorage.');
}

export { app, auth, db };

// Mock Firestore / Auth interfaces for offline/guest operation
export interface MockUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
}

export class MockFirebaseService {
  private static STORAGE_KEY = 'ai-debate-arena-debates';
  private static USER_KEY = 'ai-debate-arena-user';

  static getDebates(): any[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  static saveDebate(debate: any) {
    if (typeof window === 'undefined') return;
    const debates = this.getDebates();
    const index = debates.findIndex(d => d.id === debate.id);
    if (index >= 0) {
      debates[index] = debate;
    } else {
      debates.push(debate);
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(debates));
  }

  static getDebateById(id: string) {
    const debates = this.getDebates();
    return debates.find(d => d.id === id) || null;
  }

  static getMockUser(): MockUser | null {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  static setMockUser(user: MockUser | null) {
    if (typeof window === 'undefined') return;
    if (user) {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.USER_KEY);
    }
  }
}
export { GoogleAuthProvider, signInWithPopup, signOut };
