import { Link } from 'react-router-dom';
import { type ProductoPublic } from '../types/producto.types';

interface ProductoTableProps {
  data: ProductoPublic[];
  onEdit: (producto: ProductoPublic) => void;
  onDelete: (id: number) => void;
}

export const ProductoTable = ({ data, onEdit, onDelete }: ProductoTableProps) => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-8 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="grid grid-cols-7 gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            ID
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Nombre
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider col-span-2">
            Descripción
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Precio
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Stock
          </span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Acciones
          </span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {data.length > 0 ? (
          data.map((producto) => (
            <div
              key={producto.id}
              className="grid grid-cols-7 gap-4 p-4 items-center hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm text-gray-600">{producto.id}</span>
              <span className="text-sm font-medium text-gray-800">
                {producto.nombre}
              </span>
              <span className="text-sm text-gray-500 col-span-2">
                {producto.descripcion}
              </span>
              <span className="text-sm font-semibold text-green-600">
                ${producto.precio_base.toFixed(2)}
              </span>
              <span className="text-sm text-gray-600">
                {producto.stock_cantidad}
              </span>
              <div className="flex space-x-2">
                <Link
                  to={`/productos/${producto.id}`}
                  className="px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Ver
                </Link>
                <button
                  onClick={() => onEdit(producto)}
                  className="px-3 py-1 text-xs font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(producto.id)}
                  className="px-3 py-1 text-xs font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-gray-500">
            No hay productos registrados.
          </div>
        )}
      </div>
    </div>
  );
};