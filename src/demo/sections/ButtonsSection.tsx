import React from 'react'
import { Button } from '../../components/Button'

export const ButtonsSection: React.FC = () => {
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Buttons</h2>
      
      <div className="space-y-32">
        <div>
          <h3 className="text-h4 font-semibold mb-16">Variants</h3>
          <div className="flex flex-wrap gap-16">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="ghost">Ghost Button</Button>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Sizes</h3>
          <div className="flex flex-wrap items-center gap-16">
            <Button size="small">Small Button</Button>
            <Button size="medium">Medium Button</Button>
            <Button size="large">Large Button</Button>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">States</h3>
          <div className="flex flex-wrap gap-16">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">All Combinations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <div>
              <h4 className="text-body-small font-semibold mb-12">Primary</h4>
              <div className="space-y-8">
                <Button variant="primary" size="small" className="w-full">Small</Button>
                <Button variant="primary" size="medium" className="w-full">Medium</Button>
                <Button variant="primary" size="large" className="w-full">Large</Button>
                <Button variant="primary" disabled className="w-full">Disabled</Button>
              </div>
            </div>
            
            <div>
              <h4 className="text-body-small font-semibold mb-12">Secondary</h4>
              <div className="space-y-8">
                <Button variant="secondary" size="small" className="w-full">Small</Button>
                <Button variant="secondary" size="medium" className="w-full">Medium</Button>
                <Button variant="secondary" size="large" className="w-full">Large</Button>
                <Button variant="secondary" disabled className="w-full">Disabled</Button>
              </div>
            </div>
            
            <div>
              <h4 className="text-body-small font-semibold mb-12">Ghost</h4>
              <div className="space-y-8">
                <Button variant="ghost" size="small" className="w-full">Small</Button>
                <Button variant="ghost" size="medium" className="w-full">Medium</Button>
                <Button variant="ghost" size="large" className="w-full">Large</Button>
                <Button variant="ghost" disabled className="w-full">Disabled</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
