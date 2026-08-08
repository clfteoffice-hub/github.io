import { Request } from 'express';

export type UserRole = 'super_admin' | 'admin' | 'editor' | 'staff';

export interface JwtPayload {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

// Allowed roles per capability
export const ROLES = {
  content: ['super_admin', 'admin', 'editor'],
  admissions: ['super_admin', 'admin'],
  users: ['super_admin', 'admin'],
  media: ['super_admin', 'admin', 'editor'],
  seo: ['super_admin', 'admin', 'editor'],
  analytics: ['super_admin', 'admin'],
  settings: ['super_admin']
} as const;
