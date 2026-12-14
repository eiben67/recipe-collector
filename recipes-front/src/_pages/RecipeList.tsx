import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { deleteRecipe, searchRecipes} from '../_api/recipes';
import type { Recipe } from '../types';

export default function RecipeList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [nameQuery, setNameQuery] = useState(searchParams.get('name') ?? '');
  const [ingredientQuery, setIngredientQuery] = useState(searchParams.get('ingredient') ?? '');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState('');

  const load = () =>
    searchRecipes(nameQuery, ingredientQuery).then(setRecipes).catch((e) => setError(e.message));

  useEffect(() => {
    const name = searchParams.get('name') ?? '';
    const ingredient = searchParams.get('ingredient') ?? '';
    setNameQuery(name);
    setIngredientQuery(ingredient);
    searchRecipes(name, ingredient)
      .then(setRecipes)
      .catch((e) => setError(e.message));
  }, [searchParams]);

  const clearFilter = () => {
    setNameQuery('');
    setIngredientQuery('');
    setSearchParams({});
    searchRecipes('', '').then(setRecipes).catch((e) => setError(e.message));
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Biztosan törlöd a receptet?')) return;
    try {
      await deleteRecipe(id);
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div>
      <h1>Receptek</h1>
      <Link to="/recipes/new">Új recept</Link>
    

      <form onSubmit={(e) => { e.preventDefault(); load(); }}>
        <input placeholder="Recept neve" value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)} />{' '}
        <input placeholder="Hozzávaló (pl. tej)" value={ingredientQuery}
              onChange={(e) => setIngredientQuery(e.target.value)} />{' '}
        <button type="submit">Keresés</button>
        <button type="button" onClick={clearFilter}>Összes recept</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table>
        <thead>
          <tr><th>Név</th><th>Adag</th><th></th></tr>
        </thead>
        <tbody>
          {recipes.map((r) => (
            <tr key={r.id}>
              <td><Link to={`/recipes/${r.id}`}>{r.name}</Link></td>
              <td>{r.portion}</td>
              <td>
                <Link to={`/recipes/${r.id}/edit`}>Szerkesztés</Link>{' '}
                <button onClick={() => handleDelete(r.id!)}>Törlés</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}