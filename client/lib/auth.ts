'use client';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor' | 'staff';
  avatar?: string;
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('vtiltc_token');
}

export function setAuth(token: string, user: User) {
  localStorage.setItem('vtiltc_token', token);
  localStorage.setItem('vtiltc_user', JSON.stringify(user));
}

export function getUser(): User | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('vtiltc_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem('vtiltc_token');
  localStorage.removeItem('vtiltc_user');
}

export function isLoggedIn(): boolean {
  return !!getToken() && !!getUser();
}

export function canAccess(roles: string[]): boolean {
  const user = getUser();
  if (!user) return false;
  return roles.includes(user.role);
}
