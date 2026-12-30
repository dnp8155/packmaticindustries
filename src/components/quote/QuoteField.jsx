import { cloneElement } from 'react';
import FormField from '@/components/site/FormField';

/**
 * Binds a control to its label, hint and error for the quotation steps, so every
 * field carries the same accessible wiring without repeating it in each step.
 */
export default function QuoteField({ id, label, required, error, hint, highlight, className, children }) {
  const aria = {
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  };

  return (
    <FormField
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      hint={hint}
      highlight={highlight}
      className={className}
    >
      {cloneElement(children, aria)}
    </FormField>
  );
}