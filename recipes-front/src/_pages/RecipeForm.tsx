import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createRecipe, getRecipe, updateRecipe } from '../_api/recipes';
import type { Recipe } from '../types';

export default function RecipeForm() {
  const { id } = useParams(); // van id -> szerkesztés, nincs -> új recept
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [instructions, setInstructions] = useState('');
  const [portion, setPortion] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      getRecipe(Number(id))
        .then((r) => {
          setName(r.name);
          setInstructions(r.instructions ?? '');
          setPortion(r.portion);
        })
        .catch((e) => setError(e.message));
    }
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // ne töltse újra az oldalt
    const recipe: Recipe = { name, instructions, portion };
    try {
      if (id) await updateRecipe(Number(id), recipe);
      else await createRecipe(recipe);
      navigate('/recipes');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>{id ? 'Recept szerkesztése' : 'Új recept'}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>
        <label>Név: <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      </p>
      <p>
        <label>Adag:{' '}
          <input type="number" min={1} value={portion}
                 onChange={(e) => setPortion(Number(e.target.value))} />
        </label>
      </p>
      <p>
        <label>Elkészítés:<br />
          <textarea rows={6} value={instructions}
                    onChange={(e) => setInstructions(e.target.value)} />
        </label>
      </p>
      <button type="submit">Mentés</button>
    </form>
  );
}