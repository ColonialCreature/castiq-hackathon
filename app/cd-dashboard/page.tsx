'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, CheckCircle2, XCircle, Clock, Users } from 'lucide-react';
import { getSession } from '@/lib/auth';
import { getSubmissionsFromAPI, updateSubmissionStatusAPI } from '@/lib/api';

type Submission = {
  id: string;
  actor_id: string;
  role_id: string;
  tape_url: string;
  status: string;
  ai_score: number;
  created_at: string;
};

export default function CDDashboard() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'director') {
      router.push('/auth/director/login');
      return;
    }
    loadSubmissions();
  }, []);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const data = await getSubmissionsFromAPI();
      setSubmissions(data || []);
    } catch (err) {
      console.error('Failed to load submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id: string, status: string) => {
    try {
      await updateSubmissionStatusAPI(id, status);
      setSubmissions(prev =>
        prev.map(s => s.id === id ? { ...s, status } : s)
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'shortlisted') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'rejected') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  const shortlisted = submissions.filter(s => s.status === 'shortlisted').length;
  const pending = submissions.filter(s => s.status === 'pending').length;
  const rejected = submissions.filter(s => s.status === 'rejected').length;

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Casting Director</p>
          <h1 className="section-title">Submissions Dashboard</h1>
          <p className="section-subtitle mt-2">
            Review and manage all actor submissions ranked by AI score.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          <div className="section-card p-5 text-center">
            <div className="flex items-center justify-center gap-2 text-slate-500 mb-1">
              <Users className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">Total</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{submissions.length}</div>
          </div>
          <div className="section-card p-5 text-center">
            <div className="flex items-center justify-center gap-2 text-emerald-600 mb-1">
              <CheckCircle2 className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">Shortlisted</span>
            </div>
            <div className="text-3xl font-bold text-emerald-600">{shortlisted}</div>
          </div>
          <div className="section-card p-5 text-center">
            <div className="flex items-center justify-center gap-2 text-amber-600 mb-1">
              <Clock className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-wide">Pending</span>
            </div>
            <div className="text-3xl font-bold text-amber-600">{pending}</div>
          </div>
        </div>

        {/* Submissions Table */}
        {loading ? (
          <div className="section-card p-10 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 mx-auto" />
            <p className="mt-4 text-sm text-slate-600">Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="section-card p-10 text-center">
            <h2 className="text-lg font-semibold text-slate-900">No submissions yet</h2>
            <p className="mt-2 text-sm text-slate-600">
              Submissions will appear here once actors upload their tapes.
            </p>
          </div>
        ) : (
          <div className="section-card overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h2 className="font-semibold text-slate-900">
                All Submissions — ranked by AI score
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {submissions.map((sub, index) => (
                <div key={sub.id} className="flex items-center gap-4 px-6 py-4">
                  {/* Rank */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                    {index + 1}
                  </div>

                  {/* Actor info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {sub.tape_url || 'Actor'}
                    </p>
                    <p className="text-sm text-slate-500">
                      {sub.created_at ? new Date(sub.created_at).toLocaleDateString() : 'Recently'}
                    </p>
                  </div>

                  {/* AI Score */}
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                    <span className="text-lg font-bold text-blue-600">
                      {sub.ai_score || 0}
                    </span>
                  </div>

                  {/* Status */}
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(sub.status)}`}>
                    {sub.status || 'pending'}
                  </span>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatus(sub.id, 'shortlisted')}
                      disabled={sub.status === 'shortlisted'}
                      className="flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100 disabled:opacity-40"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Shortlist
                    </button>
                    <button
                      onClick={() => handleStatus(sub.id, 'rejected')}
                      disabled={sub.status === 'rejected'}
                      className="flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-40"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}