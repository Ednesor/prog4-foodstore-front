import { useState, useEffect } from 'react';
import { X, Utensils } from 'lucide-react';
import {
  type CategoriaCreate,
  type CategoriaPublic,
} from '../types/categoria.types';

interface CategoriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CategoriaCreate) => void;
  categoriaData?: CategoriaPublic | null;
}

export const CategoriaModal = ({
  isOpen,
  onClose,
  onSave,
  categoriaData,
}: CategoriaModalProps) => {
  const [formData, setFormData] = useState<CategoriaCreate>({
    nombre: '',
    descripcion: '',
    imagen_url: '',
    parent_id: undefined,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoriaData) {
      setFormData({
        nombre: categoriaData.nombre,
        descripcion: categoriaData.descripcion,
        imagen_url: categoriaData.imagen_url ?? '',
        parent_id: categoriaData.parent_id,
      });
    } else if (isOpen) {
      setFormData({
        nombre: '',
        descripcion: '',
        imagen_url: '',
        parent_id: undefined,
      });
    }
  }, [categoriaData, isOpen]);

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
        <div className="bg-gradient-to-r from-[#C4785A] to-[#B85C38] px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white text-display">
              {categoriaData ? 'Editar Categoría' : 'Nueva Categoría'}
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
                Nombre de la categoría
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                placeholder="Ej. Pizzas"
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
                placeholder="Describe esta categoría..."
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#4A4543] mb-1.5">
                URL de imagen
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
                value={formData.imagen_url || ''}
                onChange={(e) =>
                  setFormData({ ...formData, imagen_url: e.target.value })
                }
                placeholder="https://..."
              />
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