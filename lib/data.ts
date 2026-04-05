export type RoleItem = {
  id: string;
  title: string;
  genre: string;
  description: string;
  deadline: string;
  created_at?: string;
  createdBy?: string;
  createdAt?: string;
  location?: string;
};
export type SubmissionStatus = 'pending' | 'shortlisted' | 'rejected';

export type SubmissionItem = {
  id: string;
  actorName: string;
  actorEmail: string;
  roleId: string;
  roleTitle: string;
  genre: string;
  fileName: string;
  fileSize: string;
  status: SubmissionStatus;
  aiScore: number;
  pacing: number;
  eyeContact: number;
  emotion: number;
  clarity: number;
  feedback: string;
  createdAt: string;
};

const ROLES_KEY = 'castiq_roles';
const SUBMISSIONS_KEY = 'castiq_submissions';

const DEFAULT_ROLES: RoleItem[] = [
  {
    id: '1',
    title: 'Detective Elena Cross',
    genre: 'Crime Drama',
    description:
      'A sharp investigator balancing emotional restraint with quiet intensity. Looking for someone who can convey depth through subtle expressions.',
    deadline: '2026-04-10',
    createdBy: 'CastIQ Studio',
    createdAt: '2026-04-01',
  },
  {
    id: '2',
    title: 'Marcus Vale',
    genre: 'Thriller',
    description:
      'A conflicted whistleblower under pressure from both family and employer. High stakes, high tension performance required.',
    deadline: '2026-04-11',
    createdBy: 'CastIQ Studio',
    createdAt: '2026-04-01',
  },
  {
    id: '3',
    title: 'Nina Hart',
    genre: 'Indie Drama',
    description:
      'A vulnerable but determined young professional rebuilding her life. Requires a wide emotional range and naturalistic delivery.',
    deadline: '2026-04-12',
    createdBy: 'CastIQ Studio',
    createdAt: '2026-04-01',
  },
];

function canUseStorage() {
  return typeof window !== 'undefined';
}

export function getRoles(): RoleItem[] {
  if (!canUseStorage()) return DEFAULT_ROLES;

  const raw = localStorage.getItem(ROLES_KEY);
  if (!raw) {
    localStorage.setItem(ROLES_KEY, JSON.stringify(DEFAULT_ROLES));
    return DEFAULT_ROLES;
  }

  try {
    const parsed = JSON.parse(raw) as RoleItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(ROLES_KEY, JSON.stringify(DEFAULT_ROLES));
      return DEFAULT_ROLES;
    }
    return parsed;
  } catch {
    localStorage.setItem(ROLES_KEY, JSON.stringify(DEFAULT_ROLES));
    return DEFAULT_ROLES;
  }
}

export function saveRoles(roles: RoleItem[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(ROLES_KEY, JSON.stringify(roles));
}

export function addRole(role: Omit<RoleItem, 'id' | 'createdAt'>) {
  const nextRole: RoleItem = {
    ...role,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString().slice(0, 10),
  };

  const roles = getRoles();
  const updated = [nextRole, ...roles];
  saveRoles(updated);
  return nextRole;
}

export function getSubmissions(): SubmissionItem[] {
  if (!canUseStorage()) return [];

  const raw = localStorage.getItem(SUBMISSIONS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as SubmissionItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmissions(submissions: SubmissionItem[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
}

export function addSubmission(
  submission: Omit<SubmissionItem, 'id' | 'createdAt'>
) {
  const nextSubmission: SubmissionItem = {
    ...submission,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString().slice(0, 10),
  };

  const submissions = getSubmissions();
  const updated = [nextSubmission, ...submissions];
  saveSubmissions(updated);
  return nextSubmission;
}