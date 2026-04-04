'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Film, Loader2 } from 'lucide-react';
import {
  AppRole,
  StoredUser,
  findUserByEmail,
  getUsers,
  saveUsers,
  setSession,
} from '@/lib/auth';

type AuthMode = 'login' | 'register';

type Props = {
  role: AppRole;
  mode: AuthMode;
};

export default function AuthForm({ role, mode }: Props) {
  const router = useRouter();
  const isRegister = mode === 'register';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loginPath =
    role === 'director' ? '/auth/director/login' : '/auth/actor/login';
  const registerPath =
    role === 'director' ? '/auth/director/register' : '/auth/actor/register';
  const redirectPath =
    role === 'director' ? '/director/dashboard' : '/actor/dashboard';

  const title = isRegister
    ? `Create ${role} account`
    : `Sign in as ${role}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        if (!fullName.trim()) {
          throw new Error('Please enter your full name.');
        }

        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }

        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }

        if (findUserByEmail(email)) {
          throw new Error('An account with this email already exists.');
        }

        const users = getUsers();
        const newUser: StoredUser = {
          id: crypto.randomUUID(),
          role,
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          password,
          createdAt: new Date().toISOString(),
        };

        saveUsers([newUser, ...users]);

        setSession({
          role,
          fullName: newUser.fullName,
          email: newUser.email,
        });

        if (role === 'actor') {
          localStorage.setItem(
            'castiq_actor_profile',
            JSON.stringify({
              fullName: newUser.fullName,
              email: newUser.email,
              unionStatus: 'Non-Union',
              skills: '',
            })
          );
        }

        router.push(redirectPath);
      } else {
        const user = findUserByEmail(email);

        if (!user) {
          throw new Error('No account found with this email.');
        }

        if (user.password !== password) {
          throw new Error('Incorrect password.');
        }

        if (user.role !== role) {
          throw new Error(`This account is registered as ${user.role}.`);
        }

        setSession({
          role: user.role,
          fullName: user.fullName,
          email: user.email,
        });

        if (user.role === 'actor') {
          const existingProfile = localStorage.getItem('castiq_actor_profile');
          if (!existingProfile) {
            localStorage.setItem(
              'castiq_actor_profile',
              JSON.stringify({
                fullName: user.fullName,
                email: user.email,
                unionStatus: 'Non-Union',
                skills: '',
              })
            );
          }
        }

        router.push(redirectPath);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell page-section flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md">
        <div className="section-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-blue-600">
              <Film className="h-7 w-7 text-white" />
            </div>

            <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
            <p className="mt-2 text-sm text-slate-600">
              {role === 'director'
                ? 'Access your role management and review workflow.'
                : 'Access your profile, roles, and submissions.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
            {isRegister && (
              <div>
                <label htmlFor="fullName" className="field-label">
                  Full name
                </label>
                <input
                  id="fullName"
                  className="input-control"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="field-label">
                Email
              </label>
              <input
                id="email"
                className="input-control"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <input
                id="password"
                className="input-control"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                minLength={6}
                required
              />
            </div>

            {isRegister && (
              <div>
                <label htmlFor="confirmPassword" className="field-label">
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  className="input-control"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  minLength={6}
                  required
                />
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="primary-button w-full justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : isRegister ? (
                'Create account'
              ) : (
                'Sign in'
              )}
            </button>

            <div className="text-center text-sm text-slate-500">
              {isRegister ? 'Already have an account?' : 'Need an account?'}{' '}
              <Link
                href={isRegister ? loginPath : registerPath}
                className="font-medium text-blue-700 hover:text-blue-800"
              >
                {isRegister ? 'Sign in' : 'Create one'}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}