import React from 'react';
import { type CategoriaResponse } from '../../types/categoria';
import CategoriaCard from '../CategoriaCard/CategoriaCard';

interface Props {
  categorias: CategoriaResponse[];
  onEditCategory: (id: number) => void;
}

const CategoriaList: React.FC<Props> = ({ categorias, onEditCategory }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="grid grid-cols-6 gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Número</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider col-span-3">Descripción</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Acciones</span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {categorias.length > 0 ? (
          categorias.map((cat) => (
            <CategoriaCard 
              key={cat.id} 
              categoria={cat} 
              onEdit={onEditCategory}
            />
          ))
        ) : (
          <div className="p-8 text-center text-gray-500">
            No hay categorías registradas.
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriaList;