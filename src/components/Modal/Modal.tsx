import React from 'react'
import { X } from 'lucide-react'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, className = '' }) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])
  
  if (!isOpen) return null
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />
      
      <div
        className={`relative bg-white rounded-xlarge p-32 shadow-xlarge max-w-[600px] w-full mx-16 ${className}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        <button
          onClick={onClose}
          className="absolute top-16 right-16 p-8 rounded-medium hover:bg-grey-100 transition-colors duration-fast focus:outline-none focus:ring-2 focus:ring-safety-orange focus:ring-offset-2"
          aria-label="Close modal"
        >
          <X className="w-24 h-24 text-black" />
        </button>
        
        {title && (
          <h2 id="modal-title" className="text-h3 font-bold text-black mb-16">
            {title}
          </h2>
        )}
        
        {children}
      </div>
    </div>
  )
}

Modal.displayName = 'Modal'
