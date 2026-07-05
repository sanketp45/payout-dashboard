'use client';

import { useId } from 'react';
import styles from './Input.module.css';

export interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

export function Input({
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  autoFocus,
}: InputProps) {
  const id = useId();

  return (
    <div className={`${styles.wrapper}${disabled ? ` ${styles.wrapperDisabled}` : ''}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        className={`${styles.input}${error ? ` ${styles.inputError}` : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        autoFocus={autoFocus}
      />
      {error && <span className={styles.errorMsg}>{error}</span>}
    </div>
  );
}
