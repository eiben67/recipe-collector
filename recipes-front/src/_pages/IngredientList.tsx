import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getIngredients } from '../_api/ingredients';
import type { Ingredient } from '../types';

export default function IngredientList() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getIngredients()
      .then(setIngredients)
      .catch((e) => setError(e.message));
  }, []);

  // csoportosítás név szerint (kis- és nagybetű nélkül)
  const counts = new Map<string, { name: string; count: number }>();
  for (const i of ingredients) {
    const key = i.name.toLowerCase();
    if (!key.includes(filter.toLowerCase())) continue;
    const entry = counts.get(key);
    if (entry) entry.count++;
    else counts.set(key, { name: i.name, count: 1 });
  }
  const items = [...counts.values()].sort((a, b) => a.name.localeCompare(b.name, 'hu'));

  return (
    <div>
      <h1>Összes hozzávaló</h1>
      <p className="hint">
        Az adatbázisban szereplő hozzávalók listája. Kattints egy hozzávalóra a receptek
        szűréséhez. A hozzávalókat (felvétel, szerkesztés, törlés) a recept oldalán kezelheted.
      </p>

      <input
        className="filter"
        placeholder="Szűrés hozzávalóra..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Hozzávaló</th>
            <th>Receptek száma</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <td>
                <Link to={`/recipes?ingredient=${encodeURIComponent(item.name)}`}>
                  {item.name}
                </Link>
              </td>
              <td>
                <span className="badge">{item.count} recept</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {items.length === 0 && !error && <p>Nincs találat.</p>}
    </div>
  );
}