import React from 'react'

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, className = '', ...props }, ref) => {
    const toggleId = React.useId()
    
    return (
      <div className="inline-flex items-center gap-8">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            id={toggleId}
            className="peer sr-only"
            {...props}
          />
          <label
            htmlFor={toggleId}
            className={`
              block w-48 h-24 rounded-full bg-coffee-break cursor-pointer transition-all duration-normal
              peer-checked:bg-success
              peer-disabled:cursor-not-allowed peer-disabled:opacity-50
              peer-focus-visible:ring-2 peer-focus-visible:ring-safety-orange peer-focus-visible:ring-offset-2
              ${className}
            `}
          >
            <div className="absolute top-[2px] left-[2px] w-20 h-20 rounded-full bg-white transition-transform duration-normal peer-checked:translate-x-24" />
          </label>
        </div>
        {label && (
          <label htmlFor={toggleId} className="text-body cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
    )
  }
)

Toggle.displayName = 'Toggle'
