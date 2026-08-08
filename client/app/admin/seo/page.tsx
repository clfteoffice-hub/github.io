'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';

const pages = ['home', 'about', 'programmes', 'testing', 'certifications', 'admissions', 'news', 'gallery', 'partners', 'contact', 'student-portal'];

export default function AdminSeoPage() {
  const [seoList, setSeoList] = useState<any[]>([]);
  const [selectedPage, setSelectedPage] = useState('home');
  const [form, setForm] = useState({
    meta_title: '',
    meta_description: '',
    keywords: ''
  });
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api('/seo');
      setSeoList(data);
      const existing = data.find((s: any) => s.page === selectedPage);
      if (existing) {
        setForm({
          meta_title: existing.meta_title || '',
          meta_description: existing.meta_description || '',
          keywords: existing.keywords || ''
        });
      }
    } catch (e) {
      console.error(e);
    }
  }, [selectedPage]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api(`/seo/${selectedPage}`, {
        method: 'PUT',
        body: JSON.stringify(form)
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-800">SEO Management</h1>
      <p className="mt-1 text-sm text-gray-500">
        Edit meta titles, descriptions and keywords for each page.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setSelectedPage(p)}
            className={
              selectedPage === p
                ? 'rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white'
                : 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-soft hover:bg-gray-50'
            }
          >
            {p.replace('-', ' ')}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="mt-6 max-w-2xl space-y-4 rounded-2xl bg-white p-6 shadow-soft">
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Meta Title</label>
          <input
            value={form.meta_title}
            onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
            placeholder="Page title (max 60 characters)"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Meta Description</label>
          <textarea
            value={form.meta_description}
            onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
            rows={3}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
            placeholder="Page description (max 160 characters)"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">Keywords</label>
          <input
            value={form.keywords}
            onChange={(e) => setForm({ ...form, keywords: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
            placeholder="keyword1, keyword2, keyword3"
          />
        </div>

        {saved && (
          <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">SEO settings saved!</div>
        )}

        <button type="submit" className="btn-primary">Save SEO Settings</button>
      </form>
    </div>
  );
}
