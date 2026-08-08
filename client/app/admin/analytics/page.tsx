'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function AdminAnalyticsPage() {
  const [overview, setOverview] = useState<any>(null);
  const [pages, setPages] = useState<any[]>([]);
  const [visits, setVisits] = useState<any[]>([]);
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    api('/analytics/overview').then(setOverview).catch(console.error);
    api('/analytics/pages').then(setPages).catch(console.error);
    api('/analytics/visits?days=14').then(setVisits).catch(console.error);
    api('/analytics/applications').then(setApps).catch(console.error);
  }, []);

  const maxVisit = Math.max(1, ...visits.map((v) => v.visits));
  const maxApp = Math.max(1, ...apps.map((a) => a.count));

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-800">Analytics</h1>
      <p className="mt-1 text-sm text-gray-500">Visitor statistics, popular pages and application trends.</p>

      {/* Overview cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overview && (
          <>
            <div className="card">
              <div className="text-sm text-gray-500">Total Visits</div>
              <div className="mt-1 text-3xl font-extrabold text-brand-800">{overview.totalVisits}</div>
            </div>
            <div className="card">
              <div className="text-sm text-gray-500">Today</div>
              <div className="mt-1 text-3xl font-extrabold text-brand-800">{overview.todayVisits}</div>
            </div>
            <div className="card">
              <div className="text-sm text-gray-500">Applications</div>
              <div className="mt-1 text-3xl font-extrabold text-brand-800">{overview.totalApplications}</div>
            </div>
            <div className="card">
              <div className="text-sm text-gray-500">Users</div>
              <div className="mt-1 text-3xl font-extrabold text-brand-800">{overview.totalUsers}</div>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Popular pages */}
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h2 className="text-lg font-bold text-brand-800">Popular Pages</h2>
          <div className="mt-4 space-y-3">
            {pages.length === 0 && <p className="text-sm text-gray-400">No data yet.</p>}
            {pages.map((p) => (
              <div key={p.path} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{p.path}</span>
                <span className="badge bg-brand-50 text-brand-700">{p.visits} visits</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visits chart */}
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h2 className="text-lg font-bold text-brand-800">Visits (Last 14 Days)</h2>
          <div className="mt-4 flex h-40 items-end gap-1">
            {visits.length === 0 && <p className="text-sm text-gray-400">No data yet.</p>}
            {visits.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-brand-600"
                  style={{ height: `${(v.visits / maxVisit) * 100}%`, minHeight: 4 }}
                />
                <span className="text-[10px] text-gray-400">
                  {new Date(v.day).toLocaleDateString('en-US', { day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Applications trend */}
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="text-lg font-bold text-brand-800">Application Trends (Last 30 Days)</h2>
        <div className="mt-4 flex h-40 items-end gap-1">
          {apps.length === 0 && <p className="text-sm text-gray-400">No application data yet.</p>}
          {apps.map((a, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-t bg-gold-500"
                style={{ height: `${(a.count / maxApp) * 100}%`, minHeight: 4 }}
              />
              <span className="text-[10px] text-gray-400">
                {new Date(a.day).toLocaleDateString('en-US', { day: 'numeric' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
