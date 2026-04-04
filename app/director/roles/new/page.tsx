'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addRole } from '@/lib/data';
import { getSession } from '@/lib/auth';

export default function NewRolePage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const session = getSession();

    if (!session || session.role !== 'director') {
      router.push('/auth/director/login');
      return;
    }

    setSaving(true);

    addRole({
      title: title.trim(),
      genre: genre.trim(),
      description: description.trim(),
      deadline,
      createdBy: session.fullName,
    });

    setTimeout(() => {
      setSaving(false);
      router.push('/roles');
    }, 500);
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