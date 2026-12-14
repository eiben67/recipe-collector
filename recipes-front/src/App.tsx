import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import RecipeList from './_pages/RecipeList';
import IngredientList from './_pages/IngredientList';
import RecipeDetail from './_pages/RecipeDetail';
import RecipeForm from './_pages/RecipeForm';
import type { ReactElement } from 'react';
import { isLoggedIn, logout } from './_api/auth';
import Login from './_pages/Login';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/recipes">Receptek</NavLink>
        <NavLink to="/ingredients">Hozzávalók</NavLink>
        <button onClick={() => { logout(); window.location.href = '/login'; }}>
          Kijelentkezés
        </button>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/recipes" element={<Protected><RecipeList /></Protected>} />
        <Route path="/recipes/new" element={<Protected><RecipeForm /></Protected>} />
        <Route path="/recipes/:id" element={<Protected><RecipeDetail /></Protected>} />
        <Route path="/recipes/:id/edit" element={<Protected><RecipeForm /></Protected>} />
        <Route path="/ingredients" element={<Protected><IngredientList /></Protected>} />
        <Route path="*" element={<Navigate to="/recipes" replace />} />
      </Routes>
    </BrowserRouter>
  );

  function Protected({ children }: { children: ReactElement }) {
    return isLoggedIn() ? children : <Navigate to="/login" replace />;
}
}