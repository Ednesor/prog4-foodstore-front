import { type CategoriaPublic } from '../types/categoria.types';
import { UtensilsCrossed, Trash2 } from 'lucide-react';

interface CategoriaTableProps {
  data: CategoriaPublic[];
  onEdit: (categoria: CategoriaPublic) => void;
  onDelete: (id: number) => void;
}

export const CategoriaTable = ({
  data,
  onEdit,
  onDelete,
}: CategoriaTableProps) => {
  return (
    <div className="card-gourmet overflow-hidden">
      <div className="bg-gradient-to-r from-[#C4785A] to-[#B85C38] px-6 py-4">
        <div className="grid grid-cols-12 gap-4">
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider">
            ID
          </span>
          <span className="col-span-4 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Nombre
          </span>
          <span className="col-span-5 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Descripción
          </span>
          <span className="col-span-2 text-xs font-semibold text-white/80 uppercase tracking-wider text-right">
            Acciones
          </span>
        </div>
      </div>

      <div className="divide-y divide-[#F5EBDA]">
        {data.length > 0 ? (
          data.map((categoria, index) => (
            <div
              key={categoria.id}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#FDF6EC] transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="col-span-1 text-sm font-mono text-[#C4785A]">
                #{categoria.id}
              </span>
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FDF6EC] flex items-center justify-center">
                  <UtensilsCrossed className="w-5 h-5 text-[#C4785A]" />
                </div>
                <span className="text-sm font-semibold text-[#2D2A26]">
                  {categoria.nombre}
                </span>
              </div>
              <span className="col-span-5 text-sm text-[#6B7B4F] line-clamp-1">
                {categoria.descripcion}
              </span>
              <div className="col-span-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => onEdit(categoria)}
                  className="px-4 py-2 text-xs font-medium text-[#C4785A] bg-[#FDF6EC] rounded-lg hover:bg-[#E8B4A0] hover:text-white transition-all duration-300"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(categoria.id)}
                  className="p-2 text-xs font-medium text-red-500 bg-red-50 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 text-center">
            <UtensilsCrossed className="w-12 h-12 mx-auto text-[#E8B4A0] mb-3" />
            <p className="text-[#8B6F4E] font-medium">
              No hay categorías registradas
            </p>
            <p className="text-sm text-[#B85C38] mt-1">
              Crea tu primera categoría para comenzar
            </p>
          </div>
        )}
      </div>
    </div>
  );
};