'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, uploadFile } from '@/lib/api';

export default function AdminMediaPage() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('/media');
      setMedia(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadFile(file);
      load();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this media file?')) return;
    try {
      await api(`/media/${id}`, { method: 'DELETE' });
      load();
    } catch (e: any) {
      alert(e.message);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-800">Media Library</h1>
          <p className="mt-1 text-sm text-gray-500">Upload and organize images, PDFs, videos and logos.</p>
        </div>
        <label className="btn-primary cursor-pointer">
          {uploading ? 'Uploading...' : '+ Upload File'}
          <input type="file" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {media.length === 0 && !loading ? (
        <div className="mt-10 rounded-2xl border border-dashed border-gray-300 p-16 text-center text-gray-400">
          <div className="text-4xl">🖼️</div>
          <p className="mt-3">No media files yet. Upload your first file.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {media.map((m) => (
            <div key={m.id} className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
              {m.mime_type?.startsWith('image/') ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.filename} className="aspect-square w-full object-cover" />
              ) : (
                <div className="flex aspect-square flex-col items-center justify-center bg-gray-50 text-gray-400">
                  <div className="text-4xl">{m.mime_type?.includes('pdf') ? '📄' : '🎬'}</div>
                  <span className="mt-2 px-2 text-xs">{m.mime_type}</span>
                </div>
              )}
              <div className="absolute inset-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <span className="truncate text-xs text-white">{m.filename}</span>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="rounded-lg bg-red-500 px-2 py-1 text-xs font-semibold text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
