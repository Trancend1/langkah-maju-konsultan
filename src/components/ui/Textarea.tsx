import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
  dark?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, dark, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className={`text-small font-medium ${dark ? 'text-navy-100' : 'text-gray-700'}`}
        >
          {label}
          {props.required && (
            <span className="text-error-500 ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <textarea
          ref={ref}
          id={inputId}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          aria-invalid={error ? 'true' : undefined}
          className={cn(
            'w-full px-4 py-3 min-h-[120px] rounded-xl transition-all duration-150 resize-y',
            dark
              ? 'bg-navy-900 text-white border border-navy-400 placeholder:text-navy-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
              : 'bg-white text-gray-900 border border-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500',
            error && 'border-error-500 focus:ring-error-500 focus:border-error-500',
            className
          )}
          {...props}
        />

        {hint && !error && (
          <p id={`${inputId}-hint`} className="text-tiny text-gray-500">
            {hint}
          </p>
        )}

        {error && (
          <p id={`${inputId}-error`} role="alert" className="text-tiny text-error-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
