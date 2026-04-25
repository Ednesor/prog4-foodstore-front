import { Link } from 'react-router-dom';
import { type ProductoPublic } from '../types/producto.types';
import { ShoppingBag, Trash2, Eye } from 'lucide-react';

interface ProductoTableProps {
  data: ProductoPublic[];
  onEdit: (producto: ProductoPublic) => void;
  onDelete: (id: number) => void;
}

export const ProductoTable = ({ data, onEdit, onDelete }: ProductoTableProps) => {
  return (
    <div className="card-gourmet overflow-hidden">
      <div className="bg-gradient-to-r from-[#722F37] to-[#9B4F58] px-6 py-4">
        <div className="grid grid-cols-12 gap-4">
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider">
            ID
          </span>
          <span className="col-span-3 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Producto
          </span>
          <span className="col-span-4 text-xs font-semibold text-white/80 uppercase tracking-wider">
            Descripción
          </span>
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider text-right">
            Precio
          </span>
          <span className="col-span-1 text-xs font-semibold text-white/80 uppercase tracking-wider text-center">
            Stock
          </span>
          <span className="col-span-2 text-xs font-semibold text-white/80 uppercase tracking-wider text-right">
            Acciones
          </span>
        </div>
      </div>

      <div className="divide-y divide-[#F5EBDA]">
        {data.length > 0 ? (
          data.map((producto, index) => (
            <div
              key={producto.id}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-[#FDF6EC] transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="col-span-1 text-sm font-mono text-[#722F37]">
                #{producto.id}
              </span>
              <div className="col-span-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#722F37]/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#722F37]" />
                </div>
                <span className="text-sm font-semibold text-[#2D2A26]">
                  {producto.nombre}
                </span>
              </div>
              <span className="col-span-4 text-sm text-[#6B7B4F] line-clamp-1">
                {producto.descripcion}
              </span>
              <span className="col-span-1 text-sm font-bold text-[#722F37] text-right">
                ${producto.precio_base}
              </span>
              <div className="col-span-1 flex justify-center">
                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                  producto.stock_cantidad > 0
                    ? 'bg-[#6B7B4F]/10 text-[#6B7B4F]'
                    : 'bg-red-100 text-red-600'
                }`}>
                  {producto.stock_cantidad}
                </span>
              </div>
              <div className="col-span-2 flex items-center justify-end gap-2">
                <Link
                  to={`/productos/${producto.id}`}
                  className="p-2 text-xs font-medium text-[#722F37] bg-[#FDF6EC] rounded-lg hover:bg-[#722F37] hover:text-white transition-all duration-300"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => onEdit(producto)}
                  className="px-3 py-1.5 text-xs font-medium text-[#722F37] bg-[#FDF6EC] rounded-lg hover:bg-[#722F37] hover:text-white transition-all duration-300"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(producto.id)}
                  className="p-2 text-xs font-medium text-red-500 bg-red-50 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 text-center">
            <ShoppingBag className="w-12 h-12 mx-auto text-[#E8B4A0] mb-3" />
            <p className="text-[#8B6F4E] font-medium">
              No hay productos registrados
            </p>
            <p className="text-sm text-[#B85C38] mt-1">
              Crea tu primer producto para el menú
            </p>
          </div>
        )}
      </div>
    </div>
  );
};