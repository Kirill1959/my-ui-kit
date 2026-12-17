import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Modal.module.css';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** Нижняя часть: кнопки действий */
  footer?: ReactNode;
};

/**
 * Модальное окно на нативном <dialog>:
 * закрывается по Esc, по клику на затемнённый фон и по крестику,
 * фокус удерживается внутри окна.
 */
export function Modal({ open, onClose, title, children, footer }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-label={typeof title === 'string' ? title : undefined}
      onClose={() => {
        if (open) onClose(); // сработает при нажатии Esc
      }}
      onClick={(event) => {
        // клик по затемнённому фону (сам <dialog>), а не по содержимому
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <div className={styles.content}>
          <header className={styles.header}>
            {title && <h2 className={styles.title}>{title}</h2>}
            <button type="button" className={styles.close} aria-label="Закрыть" onClick={onClose}>
              ×
            </button>
          </header>
          <div className={styles.body}>{children}</div>
          {footer && <footer className={styles.footer}>{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
