import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProductoById } from '../services/producto.service';

export const ProductoDetallePage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: producto, isLoading } = useQuery({
    queryKey: ['productos', id],
    queryFn: () => getProductoById(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="bg-blue-50 min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Cargando producto...</p>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="bg-blue-50 min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Producto no encontrado</p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 min-h-screen">
      <header className="px-4 py-3 bg-white shadow-sm">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-gray-800">
            Detalle del Producto
          </h1>
          <Link
            to="/productos"
            className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Volver
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                ID
              </span>
              <p className="text-lg text-gray-800">{producto.id}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Nombre
              </span>
              <p className="text-lg text-gray-800">{producto.nombre}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Descripción
              </span>
              <p className="text-gray-600">{producto.descripcion}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Precio Base
              </span>
              <p className="text-lg font-semibold text-green-600">${producto.precio_base}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Stock
              </span>
              <p className="text-gray-600">{producto.stock_cantidad} unidades</p>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Estado
              </span>
              <p
                className={`text-sm font-semibold ${
                  producto.disponible ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {producto.disponible ? 'Disponible' : 'No disponible'}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};