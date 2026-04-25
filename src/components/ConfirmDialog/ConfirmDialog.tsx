import { AlertTriangle } from 'lucide-react';

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#2D2A26]/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#2D2A26] text-display">{title}</h2>
              <p className="text-sm text-[#6B7B4F] mt-0.5">{message}</p>
            </div>
          </div>
        </div>
        <div className="flex border-t border-[#F5EBDA]">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3.5 text-sm font-semibold text-[#4A4543] hover:bg-[#FDF6EC] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 px-4 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#C4785A] to-[#B85C38] hover:from-[#A65D42] hover:to-[#8B4A2E] transition-all"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};