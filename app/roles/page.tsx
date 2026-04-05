'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Tag, ArrowRight, Search } from 'lucide-react';
import { RoleItem } from '@/lib/data';
import { getRolesFromAPI } from '@/lib/api';


export default function BrowseRoles() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [roles, setRoles] = useState<RoleItem[]>([]);

useEffect(() => {
  console.log('Fetching roles from API...')
  getRolesFromAPI()
    .then(data => {
      console.log('Roles received:', data)
      setRoles(data || [])
    })
    .catch((err) => {
      console.log('Error:', err)
      setRoles([])
    })
}, []);

  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return roles;

    return roles.filter((role) =>
      [role.title, role.genre, role.description].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [roles, search]);

  const handleApply = (roleId: string) => {
    router.push(`/submit-tape?roleId=${roleId}`);
  };

  return (
    <div className="page-shell page-section">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-2">Casting opportunities</p>
          <h1 className="section-title">Open roles</h1>
          <p className="section-subtitle mt-2 max-w-2xl">
            Browse active casting calls and choose a role to begin your audition submission.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles"
            className="input-control pl-10"
          />
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {filteredRoles.length} role{filteredRoles.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {filteredRoles.length === 0 ? (
        <div className="section-card p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No roles found</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try a different title, genre, or keyword.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="section-card flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Tag className="h-5 w-5" />
                </div>

                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                  {role.genre}
                </span>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                  {role.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {role.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <div className="mb-2 text-sm text-slate-500">Created by {role.createdBy}</div>
                <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="h-4 w-4" />
                  <span>Deadline: {role.deadline}</span>
                </div>

                <button
                  onClick={() => handleApply(role.id)}
                  className="secondary-button w-full justify-center border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50"
                >
                  Apply for role
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}