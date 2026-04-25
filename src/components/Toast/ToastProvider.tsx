import { CheckCircle, XCircle, X } from 'lucide-react';
import { type ReactNode } from 'react';
import { ToastContext, useToastProvider } from './ToastContext';

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const { toasts, showToast, removeToast } = useToastProvider();

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border min-w-[300px] max-w-md animate-slide-in-right ${
              toast.type === 'success'
                ? 'bg-[#FDF6EC] border-[#6B7B4F]'
                : 'bg-red-50 border-red-200'
            }`}
          >
            {toast.type === 'success' ? (
              <div className="w-8 h-8 rounded-full bg-[#6B7B4F]/10 flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-[#6B7B4F]" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <XCircle className="w-5 h-5 text-red-500" />
              </div>
            )}
            <p
              className={`text-sm font-medium flex-1 ${
                toast.type === 'success' ? 'text-[#4A4543]' : 'text-red-700'
              }`}
            >
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 p-1.5 rounded-full hover:bg-[#F5EBDA] transition-colors"
            >
              <X className="w-4 h-4 text-[#8B6F4E]" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};