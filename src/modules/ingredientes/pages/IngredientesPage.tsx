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
  const [resetKey, setResetKey] = useState(0);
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
    setResetKey((k) => k + 1);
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
    <div className="bg-blue-50 min-h-screen">
      <header className="px-4 py-3 bg-white shadow-sm">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-gray-800">Ingredientes</h1>
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md transition-colors"
          >
            Nuevo Ingrediente
          </button>
        </div>
      </header>

      <main className="container mx-auto p-6">
        {isLoading ? (
          <p className="text-center text-gray-500">
            Cargando ingredientes...
          </p>
        ) : (
          <IngredienteTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <IngredienteModal
        key={resetKey}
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