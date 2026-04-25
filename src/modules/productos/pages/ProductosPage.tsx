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
    <div className="min-h-screen bg-[#FDF6EC]">
      <header className="bg-white border-b border-[#F5EBDA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-display text-[#2D2A26]">Productos</h1>
              <p className="text-sm text-[#6B7B4F] mt-1">Administra tu catálogo de plats</p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md"
            >
              + Nuevo Producto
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
          <ProductoTable
            data={data?.data || []}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <ProductoModal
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