const KEY = 'auth';

export const getAuth = () => sessionStorage.getItem(KEY);
export const isLoggedIn = () => getAuth() !== null;
export const logout = () => sessionStorage.removeItem(KEY);

export async function login(username: string, password: string): Promise<void> {
  const token = 'Basic ' + btoa(`${username}:${password}`);
  const response = await fetch('/api/recipes', { headers: { Authorization: token } });
  if (!response.ok) throw new Error('Hibás felhasználónév vagy jelszó');
  sessionStorage.setItem(KEY, token);
}