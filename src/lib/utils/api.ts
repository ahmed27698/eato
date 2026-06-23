export interface Recipe {
  id: number; name: string; ingredients: string[]; instructions: string[];
  prepTimeMinutes: number; cookTimeMinutes: number; servings: number;
  difficulty: string; cuisine: string; caloriesPerServing: number;
  tags: string[]; image: string; rating: number; reviewCount: number;
  mealType: string[];
}
export interface RecipesResponse { recipes: Recipe[]; total: number; skip: number; limit: number; }

const BASE = 'https://dummyjson.com';

export async function fetchRecipes(limit = 12, skip = 0): Promise<RecipesResponse> {
  const res = await fetch(`${BASE}/recipes?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error('Failed to fetch recipes');
  return res.json();
}

export async function fetchRecipe(id: number | string): Promise<Recipe> {
  const res = await fetch(`${BASE}/recipes/${id}`);
  if (!res.ok) throw new Error('Recipe not found');
  return res.json();
}

export async function searchRecipes(q: string): Promise<RecipesResponse> {
  const res = await fetch(`${BASE}/recipes/search?q=${encodeURIComponent(q)}`);
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}

export async function fetchRecipesByTag(tag: string): Promise<RecipesResponse> {
  const res = await fetch(`${BASE}/recipes/tag/${encodeURIComponent(tag)}`);
  if (!res.ok) throw new Error('Failed to fetch by tag');
  return res.json();
}

export async function fetchRecipesByMealType(type: string): Promise<RecipesResponse> {
  const res = await fetch(`${BASE}/recipes/meal-type/${encodeURIComponent(type)}`);
  if (!res.ok) throw new Error('Failed to fetch by meal type');
  return res.json();
}
