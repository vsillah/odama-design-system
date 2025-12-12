import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'info'
  children: React.ReactNode
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'primary', children, className = '', ...props }, ref) => {
    const variantStyles = {
      primary: 'bg-safety-orange text-white',
      secondary: 'bg-grey-300 text-black',
      success: 'bg-success text-white',
      info: 'bg-info text-white'
    }
    
    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center px-12 py-4 rounded-full text-caption font-semibold
          ${variantStyles[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
