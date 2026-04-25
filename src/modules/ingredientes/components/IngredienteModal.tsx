import { useState, useEffect } from 'react';
import { X, Leaf } from 'lucide-react';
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
    nombre: '',
    descripcion: '',
    es_alergeno: false,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ingredienteData) {
      setFormData({
        nombre: ingredienteData.nombre,
        descripcion: ingredienteData.descripcion,
        es_alergeno: ingredienteData.es_alergeno,
      });
    } else if (isOpen) {
      setFormData({
        nombre: '',
        descripcion: '',
        es_alergeno: false,
      });
    }
  }, [ingredienteData, isOpen]);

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
        <div className="bg-gradient-to-r from-[#6B7B4F] to-[#4A5535] px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white text-display">
              {ingredienteData ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}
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
                Nombre del ingrediente
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 input-gourmet rounded-xl text-[#2D2A26]"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                placeholder="Ej. Tomate"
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
                placeholder="Describe este ingrediente..."
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[#FDF6EC] rounded-xl">
              <div>
                <label
                  htmlFor="es_alergeno"
                  className="text-sm font-semibold text-[#4A4543]"
                >
                  ¿Es un alérgeno?
                </label>
                <p className="text-xs text-[#8B6F4E] mt-0.5">
                  Marcar si este ingrediente puede causar alergias
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={formData.es_alergeno}
                onClick={() =>
                  setFormData((prev) => ({ ...prev, es_alergeno: !prev.es_alergeno }))
                }
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  formData.es_alergeno ? 'bg-red-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${
                    formData.es_alergeno ? 'translate-x-6' : ''
                  }`}
                />
              </button>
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