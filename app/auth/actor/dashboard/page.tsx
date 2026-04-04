'use client';

import Link from 'next/link';

export default function ActorDashboardPage() {
  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Actor workspace</p>
          <h1 className="section-title">Your dashboard</h1>
          <p className="section-subtitle mt-2">
            Browse open roles, update your profile, and track your submissions.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Link href="/roles" className="section-card p-6 hover:shadow-soft transition-all">
            <h2 className="text-lg font-semibold text-slate-900">Browse roles</h2>
            <p className="mt-2 text-sm text-slate-600">
              View available casting calls and apply.
            </p>
          </Link>

          <Link href="/actor-profile" className="section-card p-6 hover:shadow-soft transition-all">
            <h2 className="text-lg font-semibold text-slate-900">My profile</h2>
            <p className="mt-2 text-sm text-slate-600">
              Update your details and special skills.
            </p>
          </Link>

          <Link href="/results" className="section-card p-6 hover:shadow-soft transition-all">
            <h2 className="text-lg font-semibold text-slate-900">Recent submission</h2>
            <p className="mt-2 text-sm text-slate-600">
              Review your latest analysis summary.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}