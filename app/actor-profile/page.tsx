'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Award, Star, ArrowRight } from 'lucide-react';

type ProfileForm = {
  fullName: string;
  email: string;
  unionStatus: string;
  skills: string;
};

export default function ActorProfile() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ProfileForm>({
    fullName: '',
    email: '',
    unionStatus: 'Non-Union',
    skills: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    localStorage.setItem('castiq_actor_profile', JSON.stringify(form));

    setTimeout(() => {
      setLoading(false);
      router.push('/roles');
    }, 800);
  };

  return (
    <div className="page-shell page-section">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Actor onboarding</p>
          <h1 className="section-title">Complete your profile</h1>
          <p className="section-subtitle mt-2 max-w-2xl">
            Add a few details so casting teams can review your background alongside your submission.
          </p>
        </div>

        <div className="section-card overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-900">Profile details</h2>
            <p className="mt-1 text-sm text-slate-600">
              This information helps keep submissions organized during review.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="field-label">
                  <User className="h-4 w-4" />
                  Full name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  required
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Ava Bennett"
                  className="input-control"
                />
              </div>

              <div>
                <label htmlFor="email" className="field-label">
                  <Mail className="h-4 w-4" />
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="ava@example.com"
                  className="input-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="unionStatus" className="field-label">
                <Award className="h-4 w-4" />
                Union status
              </label>
              <select
                id="unionStatus"
                name="unionStatus"
                value={form.unionStatus}
                onChange={handleChange}
                className="input-control bg-white"
              >
                <option>Non-Union</option>
                <option>SAG-AFTRA</option>
                <option>Equity</option>
                <option>Other</option>
              </select>
              <p className="mt-2 text-sm text-slate-500">
                Include your current union affiliation if applicable.
              </p>
            </div>

            <div>
              <label htmlFor="skills" className="field-label">
                <Star className="h-4 w-4" />
                Special skills
              </label>
              <textarea
                id="skills"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="Stage combat, improv, dialect work, singing, horseback riding..."
                rows={5}
                className="input-control resize-none"
              />
              <p className="mt-2 text-sm text-slate-500">
                Keep it concise and relevant to performance or casting.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                You can update these details later before submitting a new tape.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="primary-button w-full sm:w-auto"
              >
                {loading ? 'Saving profile...' : 'Continue to roles'}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}