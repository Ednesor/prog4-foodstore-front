import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProductoById } from '../services/producto.service';
import { ArrowLeft, ShoppingBag, Check, X } from 'lucide-react';

export const ProductoDetallePage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: producto, isLoading } = useQuery({
    queryKey: ['productos', id],
    queryFn: () => getProductoById(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDF6EC] flex items-center justify-center">
        <div className="w-10 h-10 border-3 border-[#722F37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="min-h-screen bg-[#FDF6EC] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-[#E8B4A0] mb-4" />
          <p className="text-[#8B6F4E] font-medium">Producto no encontrado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF6EC]">
      <header className="bg-white border-b border-[#F5EBDA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-display text-[#2D2A26]">
                Detalle del Producto
              </h1>
              <p className="text-sm text-[#6B7B4F] mt-1">#{producto.id}</p>
            </div>
            <Link
              to="/productos"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#4A4543] bg-[#F5EBDA] rounded-xl hover:bg-[#E8B4A0] transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card-gourmet overflow-hidden">
          <div className="bg-gradient-to-r from-[#722F37] to-[#9B4F58] px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white text-display">
                  {producto.nombre}
                </h2>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#C4785A] uppercase tracking-wider">
                  Precio Base
                </span>
                <p className="text-2xl font-bold text-[#722F37]">
                  ${producto.precio_base}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#C4785A] uppercase tracking-wider">
                  Stock
                </span>
                <p className="text-2xl font-bold text-[#4A4543]">
                  {producto.stock_cantidad}
                  <span className="text-sm font-normal text-[#8B6F4E] ml-1">unidades</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#C4785A] uppercase tracking-wider">
                  Estado
                </span>
                <div className="mt-1">
                  {producto.disponible ? (
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-[#6B7B4F]/10 text-[#6B7B4F] rounded-full">
                      <Check className="w-4 h-4" />
                      Disponible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-red-100 text-red-600 rounded-full">
                      <X className="w-4 h-4" />
                      No disponible
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#F5EBDA]">
              <span className="text-xs font-semibold text-[#C4785A] uppercase tracking-wider">
                Descripción
              </span>
              <p className="text-[#4A4543] mt-2 leading-relaxed">
                {producto.descripcion}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};