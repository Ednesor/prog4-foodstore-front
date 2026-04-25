import { useState } from 'react';
import {
  type IngredienteCreate,
  type IngredientePublic,
} from '../types/ingrediente.types';

interface IngredienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: IngredienteCreate) => void;
  ingredienteData?: IngredientePublic | null;
}

export const IngredienteModal = ({
  isOpen,
  onClose,
  onSave,
  ingredienteData,
}: IngredienteModalProps) => {
  const [formData, setFormData] = useState<IngredienteCreate>({
    nombre: ingredienteData?.nombre ?? '',
    descripcion: ingredienteData?.descripcion ?? '',
    es_alergeno: ingredienteData?.es_alergeno ?? false,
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
            {ingredienteData ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre del ingrediente
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                placeholder="Ej. Tomate"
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

            <div className="flex items-center">
              <input
                type="checkbox"
                id="es_alergeno"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                checked={formData.es_alergeno}
                onChange={(e) =>
                  setFormData({ ...formData, es_alergeno: e.target.checked })
                }
              />
              <label
                htmlFor="es_alergeno"
                className="ml-2 text-sm font-medium text-gray-700"
              >
                Es alérgeno
              </label>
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