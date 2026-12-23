import { createContext, type ReactNode } from "react";

export type DialogContextValue = {
  show: (content: ReactNode, onClose?: () => void, buttons?: ReactNode, title?: string) => void;
  showConfirm: (content: ReactNode, onConfirm: () => void, onClose?: () => void, title?: string) => void;
  close: () => void;
};

export const DialogContext = createContext<DialogContextValue | null>(null);
