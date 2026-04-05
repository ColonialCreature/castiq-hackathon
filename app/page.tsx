'use client';

import Link from 'next/link';
import { Film, User, ShieldCheck } from 'lucide-react';
import { getRolesFromAPI } from '@/lib/api';

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="page-shell page-section flex min-h-screen items-center justify-center">
        <div className="w-full max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 shadow-soft">
              <Film className="h-8 w-8 text-white" />
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Casting operations, made simpler
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              A shared platform for actors to apply to roles and for casting directors to review submissions,
              manage roles, and organize decisions.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            <div className="section-card p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <User className="h-6 w-6" />
              </div>

              <h2 className="text-xl font-semibold text-slate-900">Actor</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Sign in to browse roles, manage your profile, submit audition tapes, and track your submissions.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/auth/actor/login" className="primary-button w-full justify-center sm:w-auto">
                  Sign in
                </Link>
                <Link href="/auth/actor/register" className="secondary-button w-full justify-center sm:w-auto">
                  Create account
                </Link>
              </div>
            </div>

            <div className="section-card p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <h2 className="text-xl font-semibold text-slate-900">Casting Director</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Sign in to create roles, review submissions, compare results, and manage shortlist decisions.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/auth/director/login" className="primary-button w-full justify-center sm:w-auto">
                  Sign in
                </Link>
                <Link href="/auth/director/register" className="secondary-button w-full justify-center sm:w-auto">
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}