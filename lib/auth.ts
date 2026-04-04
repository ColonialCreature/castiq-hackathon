export type AppRole = 'actor' | 'director';

export type AppSession = {
  role: AppRole;
  fullName: string;
  email: string;
};

const SESSION_KEY = 'castiq_session';
const USERS_KEY = 'castiq_users';

export type StoredUser = {
  id: string;
  role: AppRole;
  fullName: string;
  email: string;
  password: string;
  createdAt: string;
};

export function getSession(): AppSession | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AppSession;
  } catch {
    return null;
  }
}

export function setSession(session: AppSession) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

export function getUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

export function saveUsers(users: StoredUser[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email: string) {
  return getUsers().find(
    (user) => user.email.trim().toLowerCase() === email.trim().toLowerCase()
  );
}