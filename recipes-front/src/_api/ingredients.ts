import { request } from './http';
import type { Ingredient } from '../types';

export const getIngredients = () => request<Ingredient[]>('/api/ingredients');

export const createIngredient = (recipeId: number, ingredient: Ingredient) =>
  request<Ingredient>(`/api/recipes/${recipeId}/ingredients`, {
    method: 'POST',
    body: JSON.stringify(ingredient),
  });

export const updateIngredient = (id: number, ingredient: Ingredient) =>
  request<Ingredient>(`/api/ingredients/${id}`, {
    method: 'PUT',
    body: JSON.stringify(ingredient),
  });
  
export const deleteIngredient = (id: number) =>
  request<void>(`/api/ingredients/${id}`, { method: 'DELETE' });