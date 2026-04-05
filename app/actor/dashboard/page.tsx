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

    // Load submission history — only for this actor
    const storedSubmission = localStorage.getItem('castiq_last_submission');
    if (storedSubmission) {
      try {
        const parsed = JSON.parse(storedSubmission);
        if (parsed.actorEmail === session.email) {
          setSubmissions([parsed]);
        } else {
          setSubmissions([]);
        }
      } catch {}
    }
  }, []);

  const getStatusColor = (status: string) => {
    if (status === 'shortlisted') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'rejected') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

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
            <h2 className="text-lg font-semibold text-slate-900">My Submissions</h2>
            {submissions.map((sub, i) => (
              <div key={i} className="section-card overflow-hidden">
                <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{sub.roleTitle || 'Unknown Role'}</h3>
                    <p className="text-sm text-slate-500">{sub.genre}</p>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(sub.status)}`}>
                    {sub.status || 'Pending'}
                  </span>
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
                      <span>{sub.createdAt || 'Recently submitted'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-500">Overall score:</span>
                      <span className="text-lg font-bold text-blue-600">{sub.aiScore || 0}</span>
                    </div>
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