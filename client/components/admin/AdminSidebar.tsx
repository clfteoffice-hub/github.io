'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { clearAuth, getUser } from '@/lib/auth';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/content', label: 'Content', icon: '📝' },
  { href: '/admin/admissions', label: 'Admissions', icon: '📋' },
  { href: '/admin/users', label: 'Users', icon: '👥' },
  { href: '/admin/media', label: 'Media', icon: '🖼️' },
  { href: '/admin/seo', label: 'SEO', icon: '🔍' },
  { href: '/admin/analytics', label: 'Analytics', icon: '📈' }
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = getUser();

  const handleLogout = () => {
    clearAuth();
    router.push('/admin/login');
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-brand-900 text-white">
      <div className="flex items-center gap-2 border-b border-white/10 px-6 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-sm font-extrabold text-brand-900">
          VT
        </span>
        <div>
          <div className="text-sm font-bold">VTILTC</div>
          <div className="text-xs text-white/50">Admin Panel</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const active =
            item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition',
                active ? 'bg-gold-500 text-brand-900' : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-4">
        {user && (
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
              {user.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{user.name}</div>
              <div className="truncate text-xs text-white/50">{user.role}</div>
            </div>
          </div>
        )}
        <Link
          href="/"
          className="mb-2 flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          ← View Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-xl bg-red-500/20 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/30"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
