'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { createRoleAPI } from '@/lib/api';

export default function NewRolePage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const session = getSession();

    if (!session || session.role !== 'director') {
      router.push('/auth/director/login');
      return;
    }

    setSaving(true);
    setError('');

    try {
      await createRoleAPI({
        title: title.trim(),
        genre: genre.trim(),
        description: description.trim(),
        deadline,
        created_by_email: session.email,
        created_by_name: session.fullName,
      });

      router.push('/cd-dashboard');
    } catch (err) {
      console.error('Failed to create role:', err);
      setError('Failed to create role. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Director tools</p>
          <h1 className="section-title">Create new role</h1>
          <p className="section-subtitle mt-2">
            Add a new casting role that actors can view and apply to.
          </p>
        </div>

        <div className="section-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-900">Role details</h2>
            <p className="mt-1 text-sm text-slate-600">
              Keep role information clear and concise for applicants.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="field-label" htmlFor="title">Role title</label>
              <input
                id="title"
                className="input-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Lead Detective"
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="genre">Genre</label>
              <input
                id="genre"
                className="input-control"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="Crime Drama"
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="description">Description</label>
              <textarea
                id="description"
                className="input-control resize-none"
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the role, tone, and expected performance."
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="deadline">Submission deadline</label>
              <input
                id="deadline"
                type="date"
                className="input-control"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end">
              <button type="submit" disabled={saving} className="primary-button">
                {saving ? 'Saving role...' : 'Create role'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}