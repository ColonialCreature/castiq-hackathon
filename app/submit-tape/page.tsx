'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  FileVideo,
  Loader2,
  Upload,
  Video,
} from 'lucide-react';
import { RoleItem } from '@/lib/data';
import { getSession } from '@/lib/auth';
import { getRolesFromAPI, analyzeTapeAPI } from '@/lib/api';

function SubmitTapeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleId = searchParams.get('roleId') || '';

  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    getRolesFromAPI().then(data => setRoles(data || []));
  }, []);

  const selectedRole = useMemo(() => {
    return roles.find((role) => role.id === roleId) || roles[0];
  }, [roleId, roles]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !selectedRole) return;

    const session = getSession();
    if (!session || session.role !== 'actor') {
      router.push('/auth/actor/login');
      return;
    }

    setAnalyzing(true);

    try {
      // Pass actorEmail and roleId so backend saves correctly
      const result = await analyzeTapeAPI(
        file,
        session.email,
        session.email,
        selectedRole.id
      );

      const submission = {
        actorName: session.fullName,
        actorEmail: session.email,
        roleId: selectedRole.id,
        roleTitle: selectedRole.title,
        genre: selectedRole.genre,
        fileName: file.name,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        status: 'pending',
        aiScore: result.overall_score,
        pacing: result.pacing_score,
        eyeContact: result.eye_contact_score,
        emotion: result.emotion_score,
        clarity: result.clarity_score,
        feedback: result.feedback,
        createdAt: new Date().toISOString(),
      };

      // Save to submissions history array
      const existing = localStorage.getItem('castiq_submissions_history');
      const history = existing ? JSON.parse(existing) : [];
      history.unshift(submission);
      localStorage.setItem('castiq_submissions_history', JSON.stringify(history));

      // Also keep last submission for results page
      localStorage.setItem('castiq_last_submission', JSON.stringify(submission));

      router.push(`/results?roleId=${roleId}`);

    } catch (error) {
      console.error('AI analysis failed:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  if (!selectedRole) return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Submission</p>
          <h1 className="section-title">Upload audition tape</h1>
          <p className="section-subtitle mt-2 max-w-2xl">
            Submit your tape for structured review and performance scoring.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="section-card-muted p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">Selected role</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  {selectedRole.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{selectedRole.genre}</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                <span className="font-medium text-slate-900">Deadline:</span>{' '}
                {selectedRole.deadline}
              </div>
            </div>
          </div>

          <div className="section-card overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
              <h2 className="text-lg font-semibold text-slate-900">Tape details</h2>
              <p className="mt-1 text-sm text-slate-600">
                Upload one video file to continue to analysis.
              </p>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-8">
              {analyzing ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="relative mb-6">
                    <div className="h-16 w-16 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin" />
                    <Video className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    AI is analyzing your tape
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                    Running speech analysis, eye contact tracking, and emotion detection.
                    This takes 20-30 seconds.
                  </p>
                  <div className="mt-6 h-2 w-full max-w-sm overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-full animate-pulse rounded-full bg-blue-600" />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4">
                    <div className="flex gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          Recording guidance
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-700">
                          Use a clear, front-facing shot with good lighting and minimal
                          background noise for the best review quality.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl border-2 border-dashed p-8 text-center transition-all sm:p-10 ${
                      file
                        ? 'border-blue-300 bg-blue-50/40'
                        : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    <input
                      id="file-upload"
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />

                    <div
                      className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                        file ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {file ? (
                        <CheckCircle2 className="h-7 w-7" />
                      ) : (
                        <Upload className="h-7 w-7" />
                      )}
                    </div>

                    {file ? (
                      <div>
                        <p className="text-base font-semibold text-slate-900">
                          {file.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                        <button
                          type="button"
                          className="mt-4 text-sm font-medium text-blue-700 hover:text-blue-800"
                          onClick={(e) => {
                            e.stopPropagation();
                            document.getElementById('file-upload')?.click();
                          }}
                        >
                          Choose a different file
                        </button>
                      </div>
                    ) : (
                      <div>
                        <p className="text-base font-semibold text-slate-900">
                          Select a video file
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          MP4, MOV, or WEBM up to 50 MB
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                    <div className="flex items-start gap-3">
                      <FileVideo className="mt-0.5 h-5 w-5 shrink-0 text-slate-600" />
                      <div className="text-sm text-slate-600">
                        <p className="font-medium text-slate-900">Submission checklist</p>
                        <ul className="mt-2 space-y-1">
                          <li>• One clearly visible speaker</li>
                          <li>• Stable framing and audible dialogue</li>
                          <li>• Final take only</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-500">
                      Your selected role and file details will carry into the results view.
                    </p>
                    <button
                      type="submit"
                      disabled={!file}
                      className="primary-button w-full sm:w-auto"
                    >
                      Start analysis
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SubmitTape() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      }
    >
      <SubmitTapeContent />
    </Suspense>
  );
}