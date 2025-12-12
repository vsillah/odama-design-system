import React from 'react'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'hero'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel
  children: React.ReactNode
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level, children, className = '', ...props }, ref) => {
    const styles = {
      hero: 'text-hero',
      h1: 'text-h1',
      h2: 'text-h2',
      h3: 'text-h3',
      h4: 'text-h4'
    }
    
    const Component = level === 'hero' ? 'h1' : level
    
    return React.createElement(
      Component,
      {
        ref,
        className: `${styles[level]} text-black ${className}`,
        ...props
      },
      children
    )
  }
)

Heading.displayName = 'Heading'

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: 'body' | 'body-small' | 'caption'
  children: React.ReactNode
}

export const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ variant = 'body', children, className = '', ...props }, ref) => {
    const styles = {
      body: 'text-body',
      'body-small': 'text-body-small',
      caption: 'text-caption'
    }
    
    return (
      <p
        ref={ref}
        className={`${styles[variant]} text-black ${className}`}
        {...props}
      >
        {children}
      </p>
    )
  }
)

Text.displayName = 'Text'
