import React from 'react'

export const ColorsSection: React.FC = () => {
  const colorGroups = [
    {
      title: 'Primary Colors',
      colors: [
        { name: 'Safety Orange', value: '#F26522', var: 'safety-orange' },
        { name: 'Tawny', value: '#C45E23', var: 'tawny' },
        { name: 'Lumber', value: '#F4DCC6', var: 'lumber' },
      ]
    },
    {
      title: 'Secondary Colors',
      colors: [
        { name: 'Middle Grey', value: '#828282', var: 'middle-grey' },
        { name: 'White Coffee', value: '#E9DFDB', var: 'white-coffee' },
        { name: 'Coffee Break', value: '#CDCAC9', var: 'coffee-break' },
      ]
    },
    {
      title: 'Semantic Colors',
      colors: [
        { name: 'Success', value: '#4CAF50', var: 'success' },
        { name: 'Info', value: '#5B8DEF', var: 'info' },
        { name: 'Warning', value: '#FFC107', var: 'warning' },
        { name: 'Error', value: '#F44336', var: 'error' },
      ]
    }
  ]
  
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Color Palette</h2>
      
      {colorGroups.map((group) => (
        <div key={group.title} className="mb-32">
          <h3 className="text-h4 font-semibold mb-16">{group.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {group.colors.map((color) => (
              <div key={color.name} className="flex items-center gap-16">
                <div 
                  className="w-64 h-64 rounded-medium shadow-small"
                  style={{ backgroundColor: color.value }}
                />
                <div>
                  <div className="font-semibold text-body">{color.name}</div>
                  <div className="text-body-small text-middle-grey">{color.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
