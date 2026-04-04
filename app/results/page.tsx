'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  TrendingUp,
  Eye,
  Heart,
  MessageSquare,
  FileVideo,
  Briefcase,
  User,
} from 'lucide-react';

type SubmissionSnapshot = {
  roleId?: string;
  roleTitle?: string;
  genre?: string;
  fileName?: string;
  fileSize?: string;
};

type ActorProfile = {
  fullName?: string;
  email?: string;
  unionStatus?: string;
  skills?: string;
};

const SCORES = [
  { label: 'Pacing', value: 78, icon: TrendingUp, accent: 'text-blue-700', bg: 'bg-blue-50' },
  { label: 'Eye Contact', value: 82, icon: Eye, accent: 'text-indigo-700', bg: 'bg-indigo-50' },
  { label: 'Emotion', value: 71, icon: Heart, accent: 'text-rose-700', bg: 'bg-rose-50' },
  { label: 'Clarity', value: 85, icon: MessageSquare, accent: 'text-emerald-700', bg: 'bg-emerald-50' },
];

const OVERALL_SCORE = 79;

export default function FeedbackResults() {
  const router = useRouter();

  const [submission, setSubmission] = useState<SubmissionSnapshot>({
    roleTitle: 'Detective Elena Cross',
    genre: 'Crime Drama',
    fileName: 'audition_tape.mp4',
    fileSize: '12.40 MB',
  });

  const [actor, setActor] = useState<ActorProfile>({
    fullName: 'Actor Submission',
  });

  useEffect(() => {
    const storedSubmission = localStorage.getItem('castiq_last_submission');
    const storedActor = localStorage.getItem('castiq_actor_profile');

    if (storedSubmission) {
      try {
        setSubmission(JSON.parse(storedSubmission));
      } catch {}
    }

    if (storedActor) {
      try {
        setActor(JSON.parse(storedActor));
      } catch {}
    }
  }, []);

  const overallSummary = useMemo(() => {
    const actorName = actor.fullName?.trim() || 'The performer';
    const roleTitle = submission.roleTitle || 'the selected role';

    return `${actorName} delivered a strong reading for ${roleTitle}, with especially solid clarity and eye contact. The main improvement area is giving emotional beats a little more room to land.`;
  }, [actor.fullName, submission.roleTitle]);

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => router.push('/roles')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to roles
          </button>

          <div className="status-pill border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Analysis complete
          </div>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-soft">
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="relative mx-auto md:mx-0">
                <svg className="h-32 w-32 -rotate-90 transform">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-700"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 * (1 - OVERALL_SCORE / 100)}
                    className="text-blue-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold">{OVERALL_SCORE}</span>
                </div>
              </div>

              <div className="text-center md:text-left">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Overall performance
                </p>
                <h1 className="flex items-center justify-center gap-2 text-2xl font-semibold md:justify-start">
                  Performance summary
                  <Sparkles className="h-5 w-5 text-yellow-400" />
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  {overallSummary}
                </p>
              </div>
            </div>
          </section>

          <aside className="section-card p-6">
            <h2 className="text-lg font-semibold text-slate-900">Submission details</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 text-slate-500" />
                <div>
                  <p className="font-medium text-slate-900">Actor</p>
                  <p className="text-slate-600">{actor.fullName || 'Not available'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="mt-0.5 h-4 w-4 text-slate-500" />
                <div>
                  <p className="font-medium text-slate-900">Role</p>
                  <p className="text-slate-600">{submission.roleTitle || 'Selected role'}</p>
                  <p className="text-slate-500">{submission.genre || 'Genre not available'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileVideo className="mt-0.5 h-4 w-4 text-slate-500" />
                <div>
                  <p className="font-medium text-slate-900">File</p>
                  <p className="text-slate-600">{submission.fileName || 'No file uploaded'}</p>
                  <p className="text-slate-500">{submission.fileSize || ''}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section className="mb-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SCORES.map((score) => (
              <article
                key={score.label}
                className="section-card p-6"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${score.bg} ${score.accent}`}>
                  <score.icon className="h-6 w-6" />
                </div>

                <div className="text-2xl font-semibold text-slate-900">{score.value}%</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {score.label}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Coaching notes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              A structured summary of what worked well and what to refine in the next take.
            </p>
          </div>

          <div className="grid gap-8 px-6 py-6 sm:px-8 sm:py-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 text-base font-semibold text-slate-900">Strengths</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                  Strong vocal clarity throughout the scene, especially on longer lines.
                </li>
                <li className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                  Eye contact remained consistent enough to make the delivery feel focused and direct.
                </li>
                <li className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                  Emotional shifts came through clearly without feeling exaggerated.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-semibold text-slate-900">Areas to improve</h3>
              <div className="space-y-4 text-sm leading-6 text-slate-600">
                <p>
                  The middle section felt slightly rushed. Slowing down on key beats would give the
                  scene more shape and make the emotional turns feel stronger.
                </p>
                <p>
                  In the final stretch, the delivery would benefit from one or two quieter pauses so
                  the tension has more room to build before the ending.
                </p>
                <p>
                  For the next take, keep the same clarity and grounding, but let the most important
                  lines breathe a little more.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}