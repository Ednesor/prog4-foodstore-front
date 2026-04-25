import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getIngredientes,
  createIngrediente,
  updateIngrediente,
  deleteIngrediente,
} from '../services/ingrediente.service';
import {
  type IngredienteCreate,
  type IngredientePublic,
} from '../types/ingrediente.types';
import { IngredienteTable } from '../components/IngredienteTable';
import { IngredienteModal } from '../components/IngredienteModal';
import { useToast } from '../../../components/Toast';
import { useConfirmDialog } from '../../../components/ConfirmDialog';

export const IngredientesPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIngrediente, setSelectedIngrediente] =
    useState<IngredientePublic | null>(null);
  const { ConfirmDialogComponent, showConfirm } = useConfirmDialog();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['ingredientes'],
    queryFn: getIngredientes,
  });

  const createMutation = useMutation({
    mutationFn: (data: IngredienteCreate) => createIngrediente(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setIsModalOpen(false);
      setSelectedIngrediente(null);
      showToast('Ingrediente creado con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<IngredienteCreate>;
    }) => updateIngrediente(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      setIsModalOpen(false);
      setSelectedIngrediente(null);
      showToast('Ingrediente actualizado con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteIngrediente(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ingredientes'] });
      showToast('Ingrediente eliminado con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const handleOpenCreate = () => {
    setSelectedIngrediente(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ingrediente: IngredientePublic) => {
    setSelectedIngrediente(ingrediente);
    setIsModalOpen(true);
  };

  const handleSave = (formData: IngredienteCreate) => {
    if (selectedIngrediente) {
      updateMutation.mutate({
        id: selectedIngrediente.id,
        data: formData,
      });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id: number) => {
    showConfirm({
      title: 'Eliminar ingrediente',
      message: '¿Estás seguro de que deseas eliminar este ingrediente?',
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
              <h1 className="text-2xl font-bold text-display text-[#2D2A26]">Ingredientes</h1>
              <p className="text-sm text-[#6B7B4F] mt-1">Gestiona tus ingredientes y alérgenos</p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md"
            >
              + Nuevo Ingrediente
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-3 border-[#6B7B4F] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <IngredienteTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <IngredienteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedIngrediente(null);
        }}
        onSave={handleSave}
        ingredienteData={selectedIngrediente}
      />
      <ConfirmDialogComponent />
    </div>
  );
};