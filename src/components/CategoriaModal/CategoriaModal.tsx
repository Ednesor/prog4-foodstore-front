import React, { useState } from 'react';
import { type CategoriaResponse, type CategoriaCreate } from '../../types/categoria';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CategoriaCreate) => void;
  categoriaData?: CategoriaResponse | null; // Si viene, es modo Edición
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CategoriaCreate) => void;
  categoriaData?: CategoriaResponse | null;
}

const CategoriaModal: React.FC<Props> = ({ isOpen, onClose, onSave, categoriaData }) => {
  // Inicializamos el estado directamente con los datos de la prop.
  // Al usar una 'key' externa (ver paso 2), React reiniciará este estado automáticamente.
  const [formData, setFormData] = useState<CategoriaCreate>({
    name: categoriaData?.name ?? '',
    description: categoriaData?.description ?? ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            {categoriaData ? 'Editar Categoría' : 'Nueva Categoría'}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de la categoría
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej. Pizzas"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Breve descripción..."
                rows={3}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={onClose}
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

export default CategoriaModal;