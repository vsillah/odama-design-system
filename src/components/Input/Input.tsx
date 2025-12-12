import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: boolean
  errorText?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, errorText, className = '', ...props }, ref) => {
    const inputId = React.useId()
    
    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-body-small font-medium text-black mb-8"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full bg-white border rounded-medium px-16 py-12 text-body text-black
            transition-all duration-fast
            focus:outline-none focus:border-safety-orange focus:ring-2 focus:ring-safety-orange/20 focus:ring-offset-2
            disabled:bg-grey-100 disabled:border-grey-300 disabled:text-middle-grey disabled:cursor-not-allowed
            ${error ? 'border-error ring-2 ring-error/20' : 'border-grey-300'}
            ${className}
          `}
          aria-invalid={error}
          aria-describedby={error && errorText ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && errorText && (
          <p id={`${inputId}-error`} className="mt-4 text-caption text-error">
            {errorText}
          </p>
        )}
        {!error && helperText && (
          <p id={`${inputId}-helper`} className="mt-4 text-caption text-middle-grey">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
