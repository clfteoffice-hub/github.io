'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';

type ContentType =
  | 'programmes'
  | 'certifications'
  | 'news'
  | 'events'
  | 'testimonials'
  | 'gallery'
  | 'partners'
  | 'faqs';

const contentTypes: { type: ContentType; label: string; columns: string[] }[] = [
  { type: 'programmes', label: 'Programmes', columns: ['title', 'category', 'duration', 'featured'] },
  { type: 'certifications', label: 'Certifications', columns: ['title', 'provider', 'category'] },
  { type: 'news', label: 'News', columns: ['title', 'published_at'] },
  { type: 'events', label: 'Events', columns: ['title', 'event_date', 'location'] },
  { type: 'testimonials', label: 'Testimonials', columns: ['name', 'role', 'rating'] },
  { type: 'gallery', label: 'Gallery', columns: ['title', 'category'] },
  { type: 'partners', label: 'Partners', columns: ['name', 'type'] },
  { type: 'faqs', label: 'FAQs', columns: ['question'] }
];

export default function AdminContentPage() {
  const [activeType, setActiveType] = useState<ContentType>('programmes');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Record<string, any> | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const active = contentTypes.find((c) => c.type === activeType)!;

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api(`/content/${activeType}`);
      setItems(data);
    } catch (e: any) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [activeType]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleNew = () => {
    setEditing(null);
    setFormData({});
    setShowForm(true);
  };

  const handleEdit = (item: any) => {
    setEditing(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = async (item: any) => {
    if (!confirm(`Delete this ${activeType.slice(0, -1)}?`)) return;
    try {
      await api(`/content/${activeType}/${item.id}`, { method: 'DELETE' });
      loadItems();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await api(`/content/${activeType}/${editing.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        });
      } else {
        await api(`/content/${activeType}`, {
          method: 'POST',
          body: JSON.stringify(formData)
        });
      }
      setShowForm(false);
      loadItems();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleField = (key: string, value: any) => {
    setFormData({ ...formData, [key]: value });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-800">Content Management</h1>
          <p className="mt-1 text-sm text-gray-500">Manage programmes, news, events, testimonials and more.</p>
        </div>
        <button onClick={handleNew} className="btn-primary">
          + Add New
        </button>
      </div>

      {/* Type tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {contentTypes.map((c) => (
          <button
            key={c.type}
            onClick={() => setActiveType(c.type)}
            className={
              activeType === c.type
                ? 'rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white'
                : 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-soft hover:bg-gray-50'
            }
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft">
        {loading ? (
          <div className="p-10 text-center text-gray-400">Loading...</div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-gray-400">No {active.label.toLowerCase()} yet.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-gray-500">
                {active.columns.map((col) => (
                  <th key={col} className="px-4 py-3 font-semibold capitalize">
                    {col.replace('_', ' ')}
                  </th>
                ))}
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  {active.columns.map((col) => (
                    <td key={col} className="px-4 py-3">
                      {col === 'featured' ? (
                        item[col] ? '✓' : '—'
                      ) : typeof item[col] === 'object' ? (
                        JSON.stringify(item[col])
                      ) : (
                        String(item[col] ?? '—')
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="rounded-lg bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-lift">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-brand-800">
                {editing ? `Edit ${active.label} #${editing.id}` : `Add ${active.label}`}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-2xl text-gray-400 hover:text-gray-600">
                ×
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3">
              {(editing && Object.keys(editing).length ? Object.keys(editing) : ['title', 'description', 'category', 'duration', 'featured']).map((key) => {
                if (key === 'id' || key === 'created_at' || key === 'updated_at' || key === 'published_at') return null;
                const value = formData[key];
                const isArray = Array.isArray(value);
                const displayValue = isArray ? value.join(', ') : (value ?? '');

                return (
                  <div key={key}>
                    <label className="mb-1 block text-xs font-semibold uppercase text-gray-500">
                      {key.replace('_', ' ')}
                    </label>
                    {key === 'description' || key === 'answer' || key === 'content' ? (
                      <textarea
                        value={displayValue}
                        onChange={(e) => handleField(key, e.target.value)}
                        rows={3}
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                      />
                    ) : key === 'featured' ? (
                      <select
                        value={value ? 'true' : 'false'}
                        onChange={(e) => handleField(key, e.target.value === 'true')}
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                      >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    ) : isArray ? (
                      <input
                        value={displayValue}
                        onChange={(e) => handleField(key, e.target.value.split(',').map((s) => s.trim()))}
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                        placeholder="Comma-separated values"
                      />
                    ) : (
                      <input
                        value={displayValue}
                        onChange={(e) => handleField(key, e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                      />
                    )}
                  </div>
                );
              })}

              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
