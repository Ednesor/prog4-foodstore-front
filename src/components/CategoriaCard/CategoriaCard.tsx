import React from "react";
import { type CategoriaResponse } from "../../types/categoria"; // Ajusta la ruta a tus tipos

interface Props {
    categoria: CategoriaResponse;
    onEdit: (id: number) => void;
}

const CategoriaCard: React.FC<Props> = ({ categoria, onEdit }) => {
    return (
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="flex-1 grid grid-cols-6 gap-4">
                <span className="text-gray-500 text-sm">{categoria.id}</span>

                <span className="font-medium text-gray-800">
                    {categoria.name}
                </span>

                <span className="text-gray-600 text-sm truncate pr-4 col-span-3">
                    {categoria.description}
                </span>
                <div className="flex space-x-4">
                    <button
                        onClick={() => onEdit(categoria.id)}
                        className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                    >
                        Editar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CategoriaCard;
