import React from 'react'

export interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: 'small' | 'medium' | 'large' | 'xlarge'
  alt: string
}

export const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ size = 'medium', alt, className = '', ...props }, ref) => {
    const sizeStyles = {
      small: 'w-32 h-32',
      medium: 'w-40 h-40',
      large: 'w-56 h-56',
      xlarge: 'w-80 h-80'
    }
    
    return (
      <img
        ref={ref}
        alt={alt}
        className={`
          ${sizeStyles[size]} rounded-full border-2 border-white shadow-small object-cover
          ${className}
        `}
        {...props}
      />
    )
  }
)

Avatar.displayName = 'Avatar'

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  max?: number
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({ children, max, className = '', ...props }) => {
  const childArray = React.Children.toArray(children)
  const displayChildren = max ? childArray.slice(0, max) : childArray
  const remaining = max && childArray.length > max ? childArray.length - max : 0
  
  return (
    <div className={`flex -space-x-8 ${className}`} {...props}>
      {displayChildren}
      {remaining > 0 && (
        <div className="w-40 h-40 rounded-full bg-grey-300 border-2 border-white shadow-small flex items-center justify-center text-body-small font-semibold">
          +{remaining}
        </div>
      )}
    </div>
  )
}

AvatarGroup.displayName = 'AvatarGroup'
