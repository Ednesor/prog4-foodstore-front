import { useState, type FC } from 'react';
import { ConfirmDialog } from './ConfirmDialog';

interface useConfirmDialogReturn {
  ConfirmDialogComponent: FC;
  showConfirm: (opts: { title: string; message: string }) => Promise<boolean>;
}

export const useConfirmDialog = (): useConfirmDialogReturn => {
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: '',
    message: '',
  });
  const [resolvePromise, setResolvePromise] = useState<((value: boolean) => void) | null>(null);

  const showConfirm = ({ title, message }: { title: string; message: string }): Promise<boolean> => {
    return new Promise((resolve) => {
      setDialogState({ isOpen: true, title, message });
      setResolvePromise(() => resolve);
    });
  };

  const confirm = () => {
    setDialogState((prev) => ({ ...prev, isOpen: false }));
    resolvePromise?.(true);
  };

  const cancel = () => {
    setDialogState((prev) => ({ ...prev, isOpen: false }));
    resolvePromise?.(false);
  };

  const ConfirmDialogComponent: FC = () => {
    return (
      <ConfirmDialog
        isOpen={dialogState.isOpen}
        title={dialogState.title}
        message={dialogState.message}
        onConfirm={confirm}
        onCancel={cancel}
      />
    );
  };

  return { ConfirmDialogComponent, showConfirm };
};