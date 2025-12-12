import React from 'react'

export interface TooltipProps {
  content: string
  children: React.ReactElement
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export const Tooltip: React.FC<TooltipProps> = ({ content, children, position = 'top' }) => {
  const [isVisible, setIsVisible] = React.useState(false)
  
  const positionStyles = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-8',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-8',
    left: 'right-full top-1/2 -translate-y-1/2 mr-8',
    right: 'left-full top-1/2 -translate-y-1/2 ml-8'
  }
  
  return (
    <div className="relative inline-block">
      {React.cloneElement(children, {
        onMouseEnter: () => setIsVisible(true),
        onMouseLeave: () => setIsVisible(false),
        onFocus: () => setIsVisible(true),
        onBlur: () => setIsVisible(false),
      })}
      
      {isVisible && (
        <div
          className={`
            absolute ${positionStyles[position]} z-50
            px-12 py-8 bg-black text-white text-caption rounded-[6px] shadow-medium
            whitespace-nowrap pointer-events-none
          `}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </div>
  )
}

Tooltip.displayName = 'Tooltip'
