import { ReactNode } from 'react';
import { useFormContext } from 'react-hook-form';
import { InputProps } from './types/InputProps';

export const Input = ({
  id,
  validation,
  placeholder,
  className = '',
  icon,
  ...restProps
}: InputProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const isError = errors && !!errors[id as string];
  const errorMessage = errors[id as string]?.message;

  return (
    <div className="w-full space-y-2">
      {placeholder && (
        <label
          htmlFor={id}
          className="eyebrow block ml-1 text-muted-foreground"
        >
          {placeholder}
        </label>
      )}

      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-ink transition-colors duration-300 z-10">
            {icon}
          </div>
        )}
        <input
          id={id}
          {...register(id, validation)}
          {...restProps}
          aria-invalid={isError || undefined}
          className={`w-full bg-sunken border rounded-xl py-3.5 ${
            icon ? 'pl-12' : 'pl-4'
          } pr-4 text-foreground text-sm focus:outline-none focus:border-brand-teal/50 focus:ring-4 focus:ring-brand-teal/10 transition-all placeholder:text-muted-foreground ${
            isError ? 'border-danger/50' : 'border-border-subtle'
          } ${className}`}
          placeholder={placeholder}
        />
      </div>

      {isError && (
        <span
          role="alert"
          className="block text-danger text-xs font-semibold px-1"
        >
          {errorMessage as ReactNode}
        </span>
      )}
    </div>
  );
};
