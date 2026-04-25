import { useState } from 'react';
import { type ProductoCreate, type ProductoPublic } from '../types/producto.types';

interface ProductoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ProductoCreate) => void;
  productoData?: ProductoPublic | null;
}

export const ProductoModal = ({
  isOpen,
  onClose,
  onSave,
  productoData,
}: ProductoModalProps) => {
  const [formData, setFormData] = useState<ProductoCreate>({
    nombre: productoData?.nombre ?? '',
    descripcion: productoData?.descripcion ?? '',
    precio_base: productoData ? String(productoData.precio_base) : '',
    imagenes_url: productoData?.imagenes_url ?? [],
    stock_cantidad: productoData?.stock_cantidad ?? 0,
    disponible: productoData?.disponible ?? true,
    categorias_ids: [],
    ingredientes_ids: [],
  });
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    onSave(formData);
  };

  const handleClose = () => {
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            {productoData ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre del producto
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                placeholder="Ej. Pizza Margarita"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                placeholder="Breve descripción..."
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio base
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.precio_base}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*\.?\d{0,2}$/.test(value) || value === '') {
                    setFormData({ ...formData, precio_base: value });
                  }
                }}
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock cantidad
              </label>
              <input
                type="number"
                required
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.stock_cantidad}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stock_cantidad: parseInt(e.target.value),
                  })
                }
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="disponible"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                checked={formData.disponible}
                onChange={(e) =>
                  setFormData({ ...formData, disponible: e.target.checked })
                }
              />
              <label
                htmlFor="disponible"
                className="ml-2 text-sm font-medium text-gray-700"
              >
                Disponible
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                URL de imagen
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.imagenes_url?.[0] || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    imagenes_url: [e.target.value],
                  })
                }
                placeholder="https://..."
              />
              {(formData.imagenes_url?.[0] || '').startsWith('http') && (
                <div className="mt-2">
                  <img
                    src={formData.imagenes_url?.[0]}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-md"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};