import React from 'react'

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className = '', ...props }, ref) => {
    const radioId = React.useId()
    
    return (
      <div className="inline-flex items-center gap-8">
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            id={radioId}
            className="peer sr-only"
            {...props}
          />
          <label
            htmlFor={radioId}
            className={`
              flex items-center justify-center w-20 h-20 rounded-full border-2 border-grey-300
              bg-white cursor-pointer transition-all duration-fast
              peer-checked:border-success
              peer-hover:border-safety-orange
              peer-disabled:bg-grey-100 peer-disabled:border-grey-300 peer-disabled:cursor-not-allowed
              peer-focus-visible:ring-2 peer-focus-visible:ring-safety-orange peer-focus-visible:ring-offset-2
              ${className}
            `}
          >
            <div className="w-10 h-10 rounded-full bg-success opacity-0 peer-checked:opacity-100 transition-opacity duration-fast" />
          </label>
        </div>
        {label && (
          <label htmlFor={radioId} className="text-body cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
    )
  }
)

Radio.displayName = 'Radio'
