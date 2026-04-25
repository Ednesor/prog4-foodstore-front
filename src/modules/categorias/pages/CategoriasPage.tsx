import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getCategorias,
  createCategoria,
  updateCategoria,
  deleteCategoria,
} from '../services/categoria.service';
import { type CategoriaCreate, type CategoriaPublic } from '../types/categoria.types';
import { CategoriaTable } from '../components/CategoriaTable';
import { CategoriaModal } from '../components/CategoriaModal';
import { useToast } from '../../../components/Toast';
import { useConfirmDialog } from '../../../components/ConfirmDialog';

export const CategoriasPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategoria, setSelectedCategoria] =
    useState<CategoriaPublic | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const { ConfirmDialogComponent, showConfirm } = useConfirmDialog();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['categorias'],
    queryFn: getCategorias,
  });

  const createMutation = useMutation({
    mutationFn: (data: CategoriaCreate) => createCategoria(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setIsModalOpen(false);
      setSelectedCategoria(null);
      showToast('Categoría creada con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CategoriaCreate> }) =>
      updateCategoria(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      setIsModalOpen(false);
      setSelectedCategoria(null);
      showToast('Categoría actualizada con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCategoria(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categorias'] });
      showToast('Categoría eliminada con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const handleOpenCreate = () => {
    setSelectedCategoria(null);
    setIsModalOpen(true);
    setResetKey((k) => k + 1);
  };

  const handleOpenEdit = (categoria: CategoriaPublic) => {
    setSelectedCategoria(categoria);
    setIsModalOpen(true);
  };

  const handleSave = (formData: CategoriaCreate) => {
    if (selectedCategoria) {
      updateMutation.mutate({
        id: selectedCategoria.id,
        data: formData,
      });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id: number) => {
    showConfirm({
      title: 'Eliminar categoría',
      message: '¿Estás seguro de que deseas eliminar esta categoría?',
    }).then((confirmed) => {
      if (confirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  return (
    <div className="bg-blue-50 min-h-screen">
      <header className="px-4 py-3 bg-white shadow-sm">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-gray-800">Categorías</h1>
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md transition-colors"
          >
            Nueva Categoría
          </button>
        </div>
      </header>

      <main className="container mx-auto p-6">
        {isLoading ? (
          <p className="text-center text-gray-500">Cargando categorías...</p>
        ) : (
          <CategoriaTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <CategoriaModal
        key={resetKey}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCategoria(null);
        }}
        onSave={handleSave}
        categoriaData={selectedCategoria}
      />
      <ConfirmDialogComponent />
    </div>
  );
};