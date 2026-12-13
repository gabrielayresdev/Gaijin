import React from "react";
import { Toast, ToastProvider, ToastViewport } from "../components/toast";

type ToastItem = {
  id: number;
  title: string;
  description?: string;
  open: boolean;
};

type ToastContextValue = {
  error: (title: string, description?: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

const ToastsProvider = ({ children }: React.PropsWithChildren) => {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const nextId = React.useRef(0);

  const error = React.useCallback((title: string, description?: string) => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, title, description, open: true }]);
  }, []);

  // Fecha primeiro e só remove da lista depois, para a animação de saída rodar.
  const handleOpenChange = (id: number, open: boolean) => {
    if (open) return;
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, open } : toast)),
    );
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 200);
  };

  const value = React.useMemo(() => ({ error }), [error]);

  return (
    <ToastContext.Provider value={value}>
      <ToastProvider swipeDirection="right" duration={6000}>
        {children}

        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            type="foreground"
            title={toast.title}
            description={toast.description}
            open={toast.open}
            onOpenChange={(open) => handleOpenChange(toast.id, open)}
          />
        ))}

        <ToastViewport />
      </ToastProvider>
    </ToastContext.Provider>
  );
};

export default ToastsProvider;

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastsProvider");
  }
  return context;
};
