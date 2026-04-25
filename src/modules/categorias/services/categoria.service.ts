import { axiosInstance } from '../../../api/axiosInstance';
import {
  type CategoriaCreate,
  type CategoriaUpdate,
  type CategoriaPublic,
  type CategoriaListResponse,
} from '../types/categoria.types';

export const getCategorias = async (): Promise<CategoriaListResponse> => {
  const response = await axiosInstance.get<CategoriaListResponse>('/categorias');
  return response.data;
};

export const getCategoriaById = async (id: number): Promise<CategoriaPublic> => {
  const response = await axiosInstance.get<CategoriaPublic>(`/categorias/${id}`);
  return response.data;
};

export const createCategoria = async (
  data: CategoriaCreate
): Promise<CategoriaPublic> => {
  try {
    const response = await axiosInstance.post<CategoriaPublic>('/categorias', data);
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al crear categoría');
    }
    throw error;
  }
};

export const updateCategoria = async (
  id: number,
  data: CategoriaUpdate
): Promise<CategoriaPublic> => {
  try {
    const response = await axiosInstance.patch<CategoriaPublic>(
      `/categorias/${id}`,
      data
    );
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al actualizar categoría');
    }
    throw error;
  }
};

export const deleteCategoria = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/categorias/${id}`);
};