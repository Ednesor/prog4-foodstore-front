import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from '../services/producto.service';
import {
  type ProductoCreate,
  type ProductoPublic,
} from '../types/producto.types';
import { ProductoTable } from '../components/ProductoTable';
import { ProductoModal } from '../components/ProductoModal';
import { useToast } from '../../../components/Toast';
import { useConfirmDialog } from '../../../components/ConfirmDialog';

export const ProductosPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProducto, setSelectedProducto] =
    useState<ProductoPublic | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const { ConfirmDialogComponent, showConfirm } = useConfirmDialog();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ['productos'],
    queryFn: getProductos,
  });

  const createMutation = useMutation({
    mutationFn: (data: ProductoCreate) => createProducto(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      setIsModalOpen(false);
      setSelectedProducto(null);
      showToast('Producto creado con éxito', 'success');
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
      data: Partial<ProductoCreate>;
    }) => updateProducto(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      setIsModalOpen(false);
      setSelectedProducto(null);
      showToast('Producto actualizado con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteProducto(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productos'] });
      showToast('Producto eliminado con éxito', 'success');
    },
    onError: (error: Error) => {
      showToast(error.message, 'error');
    },
  });

  const handleOpenCreate = () => {
    setSelectedProducto(null);
    setIsModalOpen(true);
    setResetKey((k) => k + 1);
  };

  const handleOpenEdit = (producto: ProductoPublic) => {
    setSelectedProducto(producto);
    setIsModalOpen(true);
  };

  const handleSave = (formData: ProductoCreate) => {
    if (selectedProducto) {
      updateMutation.mutate({
        id: selectedProducto.id,
        data: formData,
      });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id: number) => {
    showConfirm({
      title: 'Eliminar producto',
      message: '¿Estás seguro de que deseas eliminar este producto?',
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
          <h1 className="text-2xl font-bold text-gray-800">Productos</h1>
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md transition-colors"
          >
            Nuevo Producto
          </button>
        </div>
      </header>

      <main className="container mx-auto p-6">
        {isLoading ? (
          <p className="text-center text-gray-500">Cargando productos...</p>
        ) : (
          <ProductoTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <ProductoModal
        key={resetKey}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProducto(null);
        }}
        onSave={handleSave}
        productoData={selectedProducto}
      />
      <ConfirmDialogComponent />
    </div>
  );
};