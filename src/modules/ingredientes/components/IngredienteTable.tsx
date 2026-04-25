import { type IngredientePublic } from '../types/ingrediente.types';

interface IngredienteTableProps {
  data: IngredientePublic[];
  onEdit: (ingrediente: IngredientePublic) => void;
  onDelete: (id: number) => void;
}

export const IngredienteTable = ({
  data,
  onEdit,
  onDelete,
}: IngredienteTableProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="grid grid-cols-7 gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            ID
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Nombre
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider col-span-3">
            Descripción
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Alérgeno
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Acciones
          </span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {data.length > 0 ? (
          data.map((ingrediente) => (
            <div
              key={ingrediente.id}
              className="grid grid-cols-7 gap-4 p-4 items-center hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm text-gray-600">{ingrediente.id}</span>
              <span className="text-sm font-medium text-gray-800">
                {ingrediente.nombre}
              </span>
              <span className="text-sm text-gray-500 col-span-3">
                {ingrediente.descripcion}
              </span>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  ingrediente.es_alergeno
                    ? 'bg-red-100 text-red-700'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {ingrediente.es_alergeno ? 'Sí' : 'No'}
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={() => onEdit(ingrediente)}
                  className="px-3 py-1 text-xs font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(ingrediente.id)}
                  className="px-3 py-1 text-xs font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-gray-500">
            No hay ingredientes registrados.
          </div>
        )}
      </div>
    </div>
  );
};