import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../_api/auth';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate('/recipes');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Belépés</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p><input placeholder="Felhasználónév" value={username}
                onChange={(e) => setUsername(e.target.value)} /></p>
      <p><input type="password" placeholder="Jelszó" value={password}
                onChange={(e) => setPassword(e.target.value)} /></p>
      <button type="submit">Belépés</button>
    </form>
  );
}