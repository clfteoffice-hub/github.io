'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

interface Overview {
  totalVisits: number;
  todayVisits: number;
  totalApplications: number;
  pendingApplications: number;
  totalUsers: number;
  totalMedia: number;
}

export default function AdminDashboardPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/analytics/overview')
      .then(setOverview)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const statCards = overview
    ? [
        { label: 'Total Visits', value: overview.totalVisits, icon: '👁️', color: 'bg-blue-50 text-blue-700' },
        { label: 'Today Visits', value: overview.todayVisits, icon: '📅', color: 'bg-cyan-50 text-cyan-700' },
        { label: 'Applications', value: overview.totalApplications, icon: '📋', color: 'bg-green-50 text-green-700' },
        { label: 'Pending', value: overview.pendingApplications, icon: '⏳', color: 'bg-amber-50 text-amber-700' },
        { label: 'Users', value: overview.totalUsers, icon: '👥', color: 'bg-purple-50 text-purple-700' },
        { label: 'Media Files', value: overview.totalMedia, icon: '🖼️', color: 'bg-pink-50 text-pink-700' }
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-800">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-gray-500">Welcome back! Here&apos;s what&apos;s happening at VTILTC.</p>

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((s) => (
            <div key={s.label} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-500">{s.label}</div>
                  <div className="mt-1 text-3xl font-extrabold text-brand-800">{s.value}</div>
                </div>
                <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl text-2xl', s.color)}>
                  {s.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="text-lg font-bold text-brand-800">Quick Actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: '/admin/content', label: 'Manage Content', icon: '📝' },
            { href: '/admin/admissions', label: 'Review Applications', icon: '📋' },
            { href: '/admin/media', label: 'Upload Media', icon: '🖼️' },
            { href: '/admin/analytics', label: 'View Analytics', icon: '📈' }
          ].map((a) => (
            <a key={a.href} href={a.href} className="card flex items-center gap-3 hover:shadow-lift">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                {a.icon}
              </div>
              <span className="font-semibold text-brand-800">{a.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
