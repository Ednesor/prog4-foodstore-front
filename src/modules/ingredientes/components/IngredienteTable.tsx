import { type IngredientePublic } from '../types/ingrediente.types';
import { Leaf, Trash2, AlertTriangle } from 'lucide-react';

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
    <div className="card-gourmet overflow-hidden">
      <div className="bg-gradient-to-r from-[#6B7B4F] to-[#4A5535] px-6 py-4">
        <div className="grid grid-cols-12 gap-4">
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider">
            ID
          </span>
          <span className="col-span-4 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Nombre
          </span>
          <span className="col-span-4 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Descripción
          </span>
          <span className="col-span-2 text-xs font-semibold text-white/80 uppercase tracking-wider text-center">
            Alérgeno
          </span>
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider text-right">
            Acciones
          </span>
        </div>
      </div>

      <div className="divide-y divide-[#F5EBDA]">
        {data.length > 0 ? (
          data.map((ingrediente, index) => (
            <div
              key={ingrediente.id}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#FDF6EC] transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="col-span-1 text-sm font-mono text-[#6B7B4F]">
                #{ingrediente.id}
              </span>
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#6B7B4F]/10 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-[#6B7B4F]" />
                </div>
                <span className="text-sm font-semibold text-[#2D2A26]">
                  {ingrediente.nombre}
                </span>
              </div>
              <span className="col-span-4 text-sm text-[#6B7B4F] line-clamp-1">
                {ingrediente.descripcion}
              </span>
              <div className="col-span-2 flex justify-center">
                {ingrediente.es_alergeno ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-red-100 text-red-600 rounded-full">
                    <AlertTriangle className="w-3 h-3" />
                    Sí
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-[#6B7B4F]/10 text-[#6B7B4F] rounded-full">
                    No
                  </span>
                )}
              </div>
              <div className="col-span-1 flex items-center justify-end gap-2">
                <button
                  onClick={() => onEdit(ingrediente)}
                  className="px-4 py-2 text-xs font-medium text-[#6B7B4F] bg-[#FDF6EC] rounded-lg hover:bg-[#6B7B4F] hover:text-white transition-all duration-300"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(ingrediente.id)}
                  className="p-2 text-xs font-medium text-red-500 bg-red-50 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 text-center">
            <Leaf className="w-12 h-12 mx-auto text-[#B85C38] mb-3" />
            <p className="text-[#8B6F4E] font-medium">
              No hay ingredientes registrados
            </p>
            <p className="text-sm text-[#B85C38] mt-1">
              Agrega ingredientes para tu cocina
            </p>
          </div>
        )}
      </div>
    </div>
  );
};