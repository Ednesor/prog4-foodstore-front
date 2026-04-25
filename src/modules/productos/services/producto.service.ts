import { axiosInstance } from '../../../api/axiosInstance';
import {
  type ProductoCreate,
  type ProductoUpdate,
  type ProductoPublic,
  type ProductoListResponse,
} from '../types/producto.types';

export const getProductos = async (): Promise<ProductoListResponse> => {
  const response = await axiosInstance.get<ProductoListResponse>('/productos');
  return response.data;
};

export const getProductoById = async (id: number): Promise<ProductoPublic> => {
  const response = await axiosInstance.get<ProductoPublic>(`/productos/${id}`);
  return response.data;
};

export const createProducto = async (
  data: ProductoCreate
): Promise<ProductoPublic> => {
  try {
    const response = await axiosInstance.post<ProductoPublic>('/productos', data);
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al crear producto');
    }
    throw error;
  }
};

export const updateProducto = async (
  id: number,
  data: ProductoUpdate
): Promise<ProductoPublic> => {
  try {
    const response = await axiosInstance.patch<ProductoPublic>(
      `/productos/${id}`,
      data
    );
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al actualizar producto');
    }
    throw error;
  }
};

export const deleteProducto = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/productos/${id}`);
};

export const getProductosByCategoria = async (
  categoriaId: number
): Promise<ProductoPublic[]> => {
  const response = await axiosInstance.get<ProductoPublic[]>(
    `/productos/categoria/${categoriaId}`
  );
  return response.data;
};

export const getProductosByIngrediente = async (
  ingredienteId: number
): Promise<ProductoPublic[]> => {
  const response = await axiosInstance.get<ProductoPublic[]>(
    `/productos/ingrediente/${ingredienteId}`
  );
  return response.data;
};