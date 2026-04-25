import { useState, useEffect } from 'react';
import { X, ShoppingBag } from 'lucide-react';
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
    nombre: '',
    descripcion: '',
    precio_base: '',
    imagenes_url: [],
    stock_cantidad: 0,
    disponible: true,
    categorias_ids: [],
    ingredientes_ids: [],
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (productoData) {
      setFormData({
        nombre: productoData.nombre,
        descripcion: productoData.descripcion,
        precio_base: String(productoData.precio_base),
        imagenes_url: productoData.imagenes_url,
        stock_cantidad: productoData.stock_cantidad,
        disponible: productoData.disponible,
        categorias_ids: [],
        ingredientes_ids: [],
      });
    } else if (isOpen) {
      setFormData({
        nombre: '',
        descripcion: '',
        precio_base: '',
        imagenes_url: [],
        stock_cantidad: 0,
        disponible: true,
        categorias_ids: [],
        ingredientes_ids: [],
      });
    }
  }, [productoData, isOpen]);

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
    <div className="fixed inset-0 bg-[#2D2A26]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-[#722F37] to-[#9B4F58] px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white text-display">
              {productoData ? 'Editar Producto' : 'Nuevo Producto'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                Nombre del producto
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                placeholder="Ej. Pizza Margarita"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                Descripción
              </label>
              <textarea
                required
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26] resize-none"
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                placeholder="Describe este producto..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                  Precio base
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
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
                <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                  Stock
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
                  value={formData.stock_cantidad}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stock_cantidad: parseInt(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#FDF6EC] rounded-xl">
              <label
                htmlFor="disponible"
                className="text-sm font-semibold text-[#4A4543]"
              >
                ¿Disponible en el menú?
              </label>
              <button
                type="button"
                role="switch"
                aria-checked={formData.disponible}
                onClick={() =>
                  setFormData((prev) => ({ ...prev, disponible: !prev.disponible }))
                }
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  formData.disponible ? 'bg-[#6B7B4F]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${
                    formData.disponible ? 'translate-x-6' : ''
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                URL de imagen
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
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
                    className="w-full h-32 object-cover rounded-xl border border-[#F5EBDA]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-[#4A4543] bg-[#F5EBDA] rounded-xl hover:bg-[#E8B4A0] transition-all duration-300"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary px-4 py-2.5 text-sm font-semibold rounded-xl shadow-md"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};