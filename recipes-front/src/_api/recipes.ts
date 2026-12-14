import { request } from './http';
import type { Recipe } from '../types';

export const searchRecipes = (name: string, ingredient: string) => {
  const params = new URLSearchParams();
  if (name) params.set('name', name);
  if (ingredient) params.set('ingredient', ingredient);
  return request<Recipe[]>(`/api/recipes/search?${params.toString()}`);
};

export const getRecipes = () => request<Recipe[]>('/api/recipes');

export const getRecipe = (id: number) => request<Recipe>(`/api/recipes/${id}`);

export const createRecipe = (recipe: Recipe) =>
  request<Recipe>('/api/recipes', { method: 'POST', body: JSON.stringify(recipe) });

export const updateRecipe = (id: number, recipe: Recipe) =>
  request<Recipe>(`/api/recipes/${id}`, { method: 'PUT', body: JSON.stringify(recipe) });

export const deleteRecipe = (id: number) =>
  request<void>(`/api/recipes/${id}`, { method: 'DELETE' });