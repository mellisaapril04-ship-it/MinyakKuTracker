import React, { createContext, useContext, useState } from 'react';
import type { AuthUser, DonorType } from '../types/minyakku';

const AUTH_STORAGE_KEY = 'minyakku_auth_user_v1';

interface SignInPublicResult {
  ok: boolean;
  error?: string;
  isStaffAttempt?: boolean;
  attemptedEmail?: string;
}

interface SignInStaffResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  signInPublic: (email: string, password: string) => SignInPublicResult;
  registerPublic: (
    name: string,
    email: string,
    password: string,
    donorType: DonorType
  ) => SignInPublicResult;
  signInStaff: (email: string, password: string) => SignInStaffResult;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const PUBLIC_ACCOUNTS: Record<string, AuthUser> = {
  'siti@rumah.demo': {
    email: 'siti@rumah.demo',
    name: 'Ibu Siti Aminah',
    role: 'user',
    donorType: 'Rumah Tangga',
  },
  'warung@berkah.demo': {
    email: 'warung@berkah.demo',
    name: 'Warung Berkah Ibu Lina',
    role: 'user',
    donorType: 'Warung/UMKM Kuliner',
  },
};

const STAFF_ACCOUNTS: Record<string, { user: AuthUser; password: string }> = {
  'admin@minyakku.demo': {
    password: 'admin123',
    user: {
      email: 'admin@minyakku.demo',
      name: 'Nadia Kusuma',
      role: 'admin',
      title: 'Koordinator Operasional & Verifikasi',
    },
  },
};

function isStaffEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return (
    normalized in STAFF_ACCOUNTS ||
    normalized.endsWith('@minyakku.demo')
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const persistUser = (next: AuthUser | null) => {
    setUser(next);
    try {
      if (next) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write failure
    }
  };

  const signInPublic = (email: string, password: string): SignInPublicResult => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      return { ok: false, error: 'Email dan kata sandi wajib diisi.' };
    }
    if (isStaffEmail(cleanEmail)) {
      return {
        ok: false,
        isStaffAttempt: true,
        attemptedEmail: cleanEmail,
        error:
          'Akun staf/admin tidak dapat masuk melalui halaman login penyetor masyarakat. Silakan masuk melalui Portal Internal Staf.',
      };
    }

    const existing = PUBLIC_ACCOUNTS[cleanEmail] ?? {
      email: cleanEmail,
      name: cleanEmail.split('@')[0].replace(/[._]/g, ' '),
      role: 'user' as const,
      donorType: 'Rumah Tangga' as const,
    };
    persistUser(existing);
    return { ok: true };
  };

  const registerPublic = (
    name: string,
    email: string,
    password: string,
    donorType: DonorType
  ): SignInPublicResult => {
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim() || !cleanEmail || !password.trim()) {
      return { ok: false, error: 'Lengkapi seluruh data pendaftaran simulasi.' };
    }
    if (isStaffEmail(cleanEmail)) {
      return {
        ok: false,
        isStaffAttempt: true,
        attemptedEmail: cleanEmail,
        error:
          'Domain @minyakku.demo dikhususkan untuk akun staf internal. Gunakan Portal Internal Staf untuk masuk.',
      };
    }
    const created: AuthUser = {
      email: cleanEmail,
      name: name.trim(),
      role: 'user',
      donorType,
    };
    persistUser(created);
    return { ok: true };
  };

  const signInStaff = (email: string, password: string): SignInStaffResult => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      return { ok: false, error: 'Masukkan email staf dan kata sandi.' };
    }
    const staffEntry = STAFF_ACCOUNTS[cleanEmail];
    if (!staffEntry) {
      if (!isStaffEmail(cleanEmail)) {
        return {
          ok: false,
          error:
            'Akun masyarakat tidak memiliki akses ke Portal Internal Staf. Gunakan akun staf resmi (contoh: admin@minyakku.demo).',
        };
      }
      return {
        ok: false,
        error: 'Akun staf tidak ditemukan. Gunakan admin@minyakku.demo untuk simulasi.',
      };
    }
    if (password !== staffEntry.password) {
      return {
        ok: false,
        error: 'Kata sandi staf tidak sesuai. Untuk simulasi gunakan kata sandi: admin123.',
      };
    }
    persistUser(staffEntry.user);
    return { ok: true };
  };

  const logout = () => persistUser(null);

  return (
    <AuthContext.Provider
      value={{ user, signInPublic, registerPublic, signInStaff, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
