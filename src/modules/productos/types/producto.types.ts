export interface ProductoCreate {
  nombre: string;
  descripcion: string;
  precio_base: string;
  imagenes_url?: string[];
  stock_cantidad?: number;
  disponible?: boolean;
  categorias_ids?: number[];
  ingredientes_ids?: number[];
}

export interface ProductoUpdate {
  nombre?: string;
  descripcion?: string;
  precio_base?: string;
  imagenes_url?: string[];
  stock_cantidad?: number;
  disponible?: boolean;
  categorias_ids?: number[];
  ingredientes_ids?: number[];
}

export interface ProductoPublic {
  id: number;
  nombre: string;
  descripcion: string;
  precio_base: number;
  imagenes_url: string[];
  stock_cantidad: number;
  disponible: boolean;
}

export interface ProductoListResponse {
  data: ProductoPublic[];
  total: number;
}