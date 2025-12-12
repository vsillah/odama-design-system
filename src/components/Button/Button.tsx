import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  children: React.ReactNode
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'medium', className = '', children, disabled, ...props }, ref) => {
    const baseStyles = 'font-semibold rounded-medium transition-all duration-fast inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-safety-orange focus:ring-offset-2 disabled:cursor-not-allowed'
    
    const variantStyles = {
      primary: 'bg-safety-orange text-white border-none hover:bg-tawny hover:-translate-y-px hover:shadow-medium active:translate-y-0 disabled:bg-coffee-break disabled:text-middle-grey',
      secondary: 'bg-transparent text-safety-orange border-2 border-safety-orange hover:bg-[#FFF5F0] hover:border-tawny hover:text-tawny active:bg-[#FFEBE0] disabled:border-coffee-break disabled:text-middle-grey',
      ghost: 'bg-transparent text-black border-none hover:bg-grey-100 active:bg-grey-200'
    }
    
    const sizeStyles = {
      small: 'px-16 py-8 text-body-small',
      medium: 'px-24 py-12 text-body',
      large: 'px-32 py-16 text-lg'
    }
    
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
