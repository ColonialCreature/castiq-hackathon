'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Film,
  LogOut,
  User,
  LayoutDashboard,
  Briefcase,
  PlusSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { clearSession, getSession } from '@/lib/auth';
import { useEffect, useState } from 'react';

type SessionState = {
  role: 'actor' | 'director';
  fullName: string;
  email: string;
} | null;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<SessionState>(null);

  useEffect(() => {
    setSession(getSession());
  }, [pathname]);

  if (pathname === '/') return null;

  const isAuth = pathname.startsWith('/auth');
  const isActorArea =
    pathname.startsWith('/actor') ||
    pathname === '/roles' ||
    pathname === '/submit-tape' ||
    pathname === '/results' ||
    pathname === '/actor-profile';

  const isDirectorArea =
    pathname.startsWith('/director') || pathname === '/cd-dashboard';

  const handleLogout = () => {
    clearSession();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 shadow-sm">
              <Film className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-semibold tracking-tight text-slate-900">
                CastIQ
              </div>
              <div className="hidden text-xs text-slate-500 sm:block">
                Casting workflow platform
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {session?.role === 'actor' && !isAuth && (
              <>
                <Link
                  href="/actor/dashboard"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    pathname === '/actor/dashboard'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>

                <Link
                  href="/roles"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    pathname === '/roles'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <Briefcase className="h-4 w-4" />
                  <span className="hidden sm:inline">Browse Roles</span>
                </Link>

                <Link
                  href="/actor-profile"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    pathname === '/actor-profile'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">My Profile</span>
                </Link>
              </>
            )}

            {session?.role === 'director' && !isAuth && (
              <>
                <Link
                  href="/director/dashboard"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    pathname === '/director/dashboard' || pathname === '/cd-dashboard'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>

                <Link
                  href="/director/roles/new"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    pathname === '/director/roles/new'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <PlusSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">New Role</span>
                </Link>
              </>
            )}

            {session && !isAuth && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}