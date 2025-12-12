import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
  children: React.ReactNode
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hoverable = false, children, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          bg-white rounded-large p-24 border border-grey-300 shadow-small
          ${hoverable ? 'transition-all duration-[300ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:shadow-medium hover:-translate-y-[2px]' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
