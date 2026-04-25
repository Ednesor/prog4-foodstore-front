import { axiosInstance } from '../../../api/axiosInstance';
import {
  type IngredienteCreate,
  type IngredienteUpdate,
  type IngredientePublic,
  type IngredienteListResponse,
} from '../types/ingrediente.types';

export const getIngredientes = async (): Promise<IngredienteListResponse> => {
  const response = await axiosInstance.get<IngredienteListResponse>(
    '/ingredientes'
  );
  return response.data;
};

export const getIngredienteById = async (
  id: number
): Promise<IngredientePublic> => {
  const response = await axiosInstance.get<IngredientePublic>(
    `/ingredientes/${id}`
  );
  return response.data;
};

export const createIngrediente = async (
  data: IngredienteCreate
): Promise<IngredientePublic> => {
  try {
    const response = await axiosInstance.post<IngredientePublic>(
      '/ingredientes',
      data
    );
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al crear ingrediente');
    }
    throw error;
  }
};

export const updateIngrediente = async (
  id: number,
  data: IngredienteUpdate
): Promise<IngredientePublic> => {
  try {
    const response = await axiosInstance.patch<IngredientePublic>(
      `/ingredientes/${id}`,
      data
    );
    return response.data;
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'response' in error) {
      const err = error as { response?: { data?: { detail?: string } } };
      throw new Error(err.response?.data?.detail || 'Error al actualizar ingrediente');
    }
    throw error;
  }
};

export const deleteIngrediente = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/ingredientes/${id}`);
};