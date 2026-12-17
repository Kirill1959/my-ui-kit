import type { FormEvent, FormHTMLAttributes } from 'react';
import styles from './Form.module.css';

type FormProps = Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> & {
  /** Вызывается при отправке; получает значения всех полей с атрибутом name */
  onSubmit?: (values: Record<string, string>) => void;
};

export function Form({ onSubmit, className, ...props }: FormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // не перезагружаем страницу
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    onSubmit?.(values);
  };

  const classes = [styles.form, className].filter(Boolean).join(' ');
  return <form className={classes} onSubmit={handleSubmit} {...props} />;
}
