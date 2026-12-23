import styled from "@emotion/styled";
import { Dialog } from "primereact/dialog";
import { useCallback, useMemo, useRef, useState, type PropsWithChildren, type ReactNode } from "react";
import { useTheme } from "../../theme/useTheme";
import type { Theme } from "../../theme";
import { Button } from "../Button";
import { DialogContext } from "./DialogContext";

type DialogState = {
  content: ReactNode;
  onConfirm?: () => void;
  onClose?: () => void;
  buttons?: ReactNode;
  title?: string;
};

const StyledDialog = styled(Dialog) <{ theme: Theme }>`
  width: min(32rem, calc(100vw - 2rem));
  max-height: calc(100vh - 2rem);
  border-radius: 0.5rem;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.text.primary};
  background: ${({ theme }) => theme.colors.background};
  font-family: ${({ theme }) => theme.typography.body.font};
  border: 1px solid ${({ theme }) => theme.name === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.06)"};
  box-shadow: ${({ theme }) => theme.name === "dark"
    ? "0 1.5rem 3rem -0.75rem rgba(0, 0, 0, 0.5), 0 0.5rem 1rem -0.5rem rgba(0, 0, 0, 0.3)"
    : "0 1.5rem 3rem -0.75rem rgba(0, 0, 0, 0.2), 0 0.5rem 1rem -0.5rem rgba(0, 0, 0, 0.12)"};

  .p-dialog-header {
    display: flex;
    justify-content: space-between;
    padding: 1rem 1rem 0;
  }

  .p-dialog-header-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    padding: 0;
    border: 0;
    border-radius: 0.375rem;
    color: ${({ theme }) => theme.colors.text.primary};
    background: transparent;
    cursor: pointer;
  }

  .p-dialog-header-close:hover {
    background: ${({ theme }) => theme.colors.foreground};
  }

  .p-dialog-header-close:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary300};
    outline-offset: 2px;
  }

  .p-dialog-content {
    padding: 1.5rem;
    overflow-y: auto;
  }

  .p-dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0 1.5rem 1.5rem;
  }
`;

export const DialogProvider = ({ children }: PropsWithChildren) => {
  const { theme } = useTheme();
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const currentDialog = useRef<DialogState | null>(null);

  const open = useCallback((next: DialogState) => {
    currentDialog.current = next;
    setDialog(next);
  }, []);

  const show = useCallback((content: ReactNode, onClose?: () => void, buttons?: ReactNode, title?: string) => {
    open({ content, onClose, buttons, title });
  }, [open]);

  const showConfirm = useCallback((content: ReactNode, onConfirm: () => void, onClose?: () => void, title?: string) => {
    open({ content, onConfirm, onClose, title });
  }, [open]);

  const close = useCallback((confirmed = false) => {
    const active = currentDialog.current;
    if (!active) return;
    currentDialog.current = null;
    setDialog(null);
    try {
      if (confirmed) active.onConfirm?.();
    } finally {
      active.onClose?.();
    }
  }, []);

  const dismiss = useCallback(() => close(), [close]);
  const value = useMemo(() => ({ show, showConfirm, close: dismiss }), [show, showConfirm, dismiss]);

  return (
    <DialogContext.Provider value={value}>
      {children}
      <StyledDialog
        theme={theme}
        visible={dialog !== null}
        onHide={() => close()}
        modal
        maskStyle={{ backgroundColor: theme.name === "dark" ? "rgba(0, 0, 0, 0.55)" : "rgba(20, 24, 32, 0.35)" }}
        dismissableMask={false}
        closeOnEscape={false}
        header={dialog?.title}
        aria-label={dialog?.title || (dialog?.onConfirm ? "Confirmation" : "Message")}
        footer={dialog && (dialog.buttons !== undefined ? dialog.buttons : (
          <>
            {dialog.onConfirm && <Button variant="secondary" onClick={() => close()}>Cancel</Button>}
            <Button onClick={() => close(Boolean(dialog.onConfirm))}>
              {dialog.onConfirm ? "Confirm" : "OK"}
            </Button>
          </>
        ))}
      >
        {dialog?.content}
      </StyledDialog>
    </DialogContext.Provider>
  );
};
