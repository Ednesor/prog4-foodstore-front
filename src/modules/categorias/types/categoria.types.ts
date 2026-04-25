export interface CategoriaCreate {
  nombre: string;
  descripcion: string;
  imagen_url?: string;
  parent_id?: number;
}

export interface CategoriaUpdate {
  nombre?: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number;
  is_active?: boolean;
}

export interface CategoriaPublic {
  id: number;
  nombre: string;
  descripcion: string;
  imagen_url: string;
  parent_id?: number;
}

export interface CategoriaListResponse {
  data: CategoriaPublic[];
  total: number;
}