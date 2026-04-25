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
    <div className="min-h-screen bg-[#FDF6EC]">
      <header className="bg-white border-b border-[#F5EBDA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-display text-[#2D2A26]">Categorías</h1>
              <p className="text-sm text-[#6B7B4F] mt-1">Organiza tu menú por categorías</p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md"
            >
              + Nueva Categoría
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-3 border-[#C4785A] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <CategoriaTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <CategoriaModal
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