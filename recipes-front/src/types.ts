export interface Ingredient {
  id?: number;
  name: string;
  quantity: number;
  unit?: string;
}

export interface Recipe {
  id?: number;
  name: string;
  instructions?: string;
  portion: number;
  ingredients?: Ingredient[];
}