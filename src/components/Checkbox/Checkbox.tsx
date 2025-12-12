import React from 'react'
import { Check } from 'lucide-react'

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', ...props }, ref) => {
    const checkboxId = React.useId()
    
    return (
      <div className="inline-flex items-center gap-8">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="peer sr-only"
            {...props}
          />
          <label
            htmlFor={checkboxId}
            className={`
              flex items-center justify-center w-20 h-20 rounded-small border-2 border-grey-300
              bg-white cursor-pointer transition-all duration-fast
              peer-checked:bg-success peer-checked:border-success
              peer-hover:border-safety-orange
              peer-disabled:bg-grey-100 peer-disabled:border-grey-300 peer-disabled:cursor-not-allowed
              peer-focus-visible:ring-2 peer-focus-visible:ring-safety-orange peer-focus-visible:ring-offset-2
              ${className}
            `}
          >
            <Check className="w-16 h-16 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
          </label>
        </div>
        {label && (
          <label htmlFor={checkboxId} className="text-body cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
