export interface IngredienteCreate {
  nombre: string;
  descripcion: string;
  es_alergeno?: boolean;
}

export interface IngredienteUpdate {
  nombre?: string;
  descripcion?: string;
  es_alergeno?: boolean;
}

export interface IngredientePublic {
  id: number;
  nombre: string;
  descripcion: string;
  es_alergeno: boolean;
}

export interface IngredienteListResponse {
  data: IngredientePublic[];
  total: number;
}