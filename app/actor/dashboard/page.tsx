'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, Eye, Heart, MessageSquare, ArrowRight, Clock } from 'lucide-react';
import { getSession } from '@/lib/auth';

type Submission = {
  roleTitle: string;
  genre: string;
  fileName: string;
  aiScore: number;
  pacing: number;
  eyeContact: number;
  emotion: number;
  clarity: number;
  status: string;
  createdAt: string;
  feedback: string;
  actorEmail: string;
};

export default function ActorDashboard() {
  const router = useRouter();
  const [actor, setActor] = useState({ fullName: '', email: '' });
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'actor') {
      router.push('/auth/actor/login');
      return;
    }

    // Load actor profile
    const storedActor = localStorage.getItem('castiq_actor_profile');
    if (storedActor) {
      try { setActor(JSON.parse(storedActor)); } catch {}
    }

    // Load ALL submissions for this actor
    const storedHistory = localStorage.getItem('castiq_submissions_history');
    if (storedHistory) {
      try {
        const history = JSON.parse(storedHistory) as Submission[];
        const mySubmissions = history.filter(
          s => s.actorEmail === session.email
        );
        setSubmissions(mySubmissions);
      } catch {}
    }
  }, []);

  const getStatusColor = (status: string) => {
    if (status === 'shortlisted') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'rejected') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  const avgScore = submissions.length > 0
    ? Math.round(submissions.reduce((sum, s) => sum + (s.aiScore || 0), 0) / submissions.length)
    : 0;

  const shortlisted = submissions.filter(s => s.status === 'shortlisted').length;

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <p className="eyebrow mb-2">Actor Portal</p>
          <h1 className="section-title">Welcome back, {actor.fullName || 'Actor'}</h1>
          <p className="section-subtitle mt-2">
            Track your submissions and performance scores.
          </p>
        </div>

        {/* Stats */}
        {submissions.length > 0 && (
          <div className="mb-8 grid grid-cols-3 gap-4">
            <div className="section-card p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Total Submissions</p>
              <p className="text-3xl font-bold text-slate-900">{submissions.length}</p>
            </div>
            <div className="section-card p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Avg AI Score</p>
              <p className="text-3xl font-bold text-blue-600">{avgScore}</p>
            </div>
            <div className="section-card p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Shortlisted</p>
              <p className="text-3xl font-bold text-emerald-600">{shortlisted}</p>
            </div>
          </div>
        )}

        <div className="mb-8 flex gap-4">
          <button
            onClick={() => router.push('/roles')}
            className="primary-button"
          >
            Browse Roles
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => router.push('/actor-profile')}
            className="secondary-button"
          >
            Edit Profile
          </button>
        </div>

        {submissions.length === 0 ? (
          <div className="section-card p-10 text-center">
            <h2 className="text-lg font-semibold text-slate-900">No submissions yet</h2>
            <p className="mt-2 text-sm text-slate-600">
              Browse open roles and submit your first audition tape.
            </p>
            <button
              onClick={() => router.push('/roles')}
              className="primary-button mt-6 inline-flex"
            >
              Browse Roles
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-semibold text-slate-900">
              My Submissions ({submissions.length})
            </h2>
            {submissions.map((sub, i) => (
              <div key={i} className="section-card overflow-hidden">
                <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{sub.roleTitle || 'Unknown Role'}</h3>
                    <p className="text-sm text-slate-500">{sub.genre}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-blue-600">
                      Score: {sub.aiScore || 0}
                    </span>
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(sub.status)}`}>
                      {sub.status || 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="px-6 py-5">
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-5">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-xs font-medium">Pacing</span>
                      </div>
                      <div className="text-2xl font-semibold text-slate-900">{sub.pacing || 0}%</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-indigo-600 mb-1">
                        <Eye className="h-4 w-4" />
                        <span className="text-xs font-medium">Eye Contact</span>
                      </div>
                      <div className="text-2xl font-semibold text-slate-900">{sub.eyeContact || 0}%</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-rose-600 mb-1">
                        <Heart className="h-4 w-4" />
                        <span className="text-xs font-medium">Emotion</span>
                      </div>
                      <div className="text-2xl font-semibold text-slate-900">{sub.emotion || 0}%</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-emerald-600 mb-1">
                        <MessageSquare className="h-4 w-4" />
                        <span className="text-xs font-medium">Clarity</span>
                      </div>
                      <div className="text-2xl font-semibold text-slate-900">{sub.clarity || 0}%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Clock className="h-4 w-4" />
                      <span>
                        {sub.createdAt
                          ? new Date(sub.createdAt).toLocaleDateString()
                          : 'Recently submitted'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">{sub.fileName}</p>
                  </div>

                  {sub.feedback && (
                    <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
                      <p className="text-xs font-semibold text-slate-500 mb-1">AI Coaching Feedback</p>
                      <p className="text-sm text-slate-600 leading-6">{sub.feedback}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}