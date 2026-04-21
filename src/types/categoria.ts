export interface CategoriaCreate {
  name: string;
  description: string;
}

export interface CategoriaUpdate {
  name?: string;
  description?: string;
}

export interface CategoriaResponse {
  id: number;
  name: string;
  description: string;
}