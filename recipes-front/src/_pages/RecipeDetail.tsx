import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRecipe } from '../_api/recipes';
import { createIngredient, deleteIngredient, updateIngredient } from '../_api/ingredients';
import type { Ingredient, Recipe } from '../types';

export default function RecipeDetail() {
  const { id } = useParams();
  const recipeId = Number(id);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [error, setError] = useState('');

  // adagátszámítás: null = az eredeti adag
  const [servings, setServings] = useState<number | null>(null);

  // a hozzávaló-űrlap állapota
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('');

  const load = () => getRecipe(recipeId).then(setRecipe).catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, [id]);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setQuantity(1);
    setUnit('');
  };

  const startEdit = (i: Ingredient) => {
    setEditingId(i.id!);
    setName(i.name);
    setQuantity(i.quantity); // szerkesztéskor az eredeti mennyiség kerül az űrlapba
    setUnit(i.unit ?? '');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ingredient: Ingredient = { name, quantity, unit };
    try {
      if (editingId) await updateIngredient(editingId, ingredient);
      else await createIngredient(recipeId, ingredient);
      resetForm();
      setError('');
      await load();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDelete = async (ingredientId: number) => {
    try {
      await deleteIngredient(ingredientId);
      await load();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (!recipe) return <p>{error || 'Betöltés...'}</p>;

  // adagátszámítás
  const current = servings ?? recipe.portion;
  const factor = current / recipe.portion;

  return (
    <div className="detail">
      <Link to="/recipes">← Vissza</Link>
      <h1>{recipe.name}</h1>
      <p>
        Adag:{' '}
        <input
          type="number"
          min={1}
          value={current}
          onChange={(e) => setServings(Number(e.target.value))}
        />
      </p>
      <p>{recipe.instructions}</p>

      <h2>Hozzávalók</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Név</th>
            <th>Mennyiség</th>
            <th>Egység</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {(recipe.ingredients ?? []).map((i) => (
            <tr key={i.id}>
              <td>{i.name}</td>
              <td>{Math.round(i.quantity * factor * 100) / 100}</td>
              <td>{i.unit}</td>
              <td>
                <button onClick={() => startEdit(i)}>Szerkesztés</button>{' '}
                <button onClick={() => handleDelete(i.id!)}>Törlés</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>{editingId ? 'Hozzávaló szerkesztése' : 'Új hozzávaló'}</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Név" value={name} onChange={(e) => setName(e.target.value)} />{' '}
        <input
          type="number"
          step="any"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />{' '}
        <input
          placeholder="Egység (pl. dl)"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />{' '}
        <button type="submit">{editingId ? 'Mentés' : 'Hozzáadás'}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Mégse
          </button>
        )}
      </form>
    </div>
  );
}