import { getAuth, logout } from './auth';

export async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const auth = getAuth();
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? { Authorization: auth } : {}),
    },
  });

  if (response.status === 401) {
    logout();
    window.location.href = '/login';
    throw new Error('Be kell jelentkezned');
  }

  if (!response.ok) {
    // a backend 400-as válaszában ott van az "errors" mező
    const problem = await response.json().catch(() => null);
    throw new Error(
      problem?.errors ? Object.values(problem.errors).join(', ') : `Hiba: ${response.status}`
    );
  }

  if (response.status === 204) return undefined as T; // DELETE: nincs törzs

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}