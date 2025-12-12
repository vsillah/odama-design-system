import React from 'react'
import { Input } from '../../components/Input'
import { Checkbox } from '../../components/Checkbox'
import { Radio } from '../../components/Radio'
import { Toggle } from '../../components/Toggle'

export const FormsSection: React.FC = () => {
  const [selectedRadio, setSelectedRadio] = React.useState('option1')
  
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Form Controls</h2>
      
      <div className="space-y-32">
        <div>
          <h3 className="text-h4 font-semibold mb-16">Inputs</h3>
          <div className="space-y-16 max-w-md">
            <Input label="Email" placeholder="Enter your email" helperText="We'll never share your email" />
            <Input label="Password" type="password" placeholder="Enter password" />
            <Input label="Disabled Input" disabled value="This is disabled" />
            <Input label="Error State" error errorText="This field is required" />
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Checkboxes</h3>
          <div className="space-y-12">
            <Checkbox label="I agree to the terms and conditions" />
            <Checkbox label="Subscribe to newsletter" defaultChecked />
            <Checkbox label="Disabled checkbox" disabled />
            <Checkbox label="Disabled checked" disabled defaultChecked />
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Radio Buttons</h3>
          <div className="space-y-12">
            <Radio 
              label="Option 1" 
              name="demo-radio" 
              value="option1"
              checked={selectedRadio === 'option1'}
              onChange={(e) => setSelectedRadio(e.target.value)}
            />
            <Radio 
              label="Option 2" 
              name="demo-radio" 
              value="option2"
              checked={selectedRadio === 'option2'}
              onChange={(e) => setSelectedRadio(e.target.value)}
            />
            <Radio 
              label="Option 3" 
              name="demo-radio" 
              value="option3"
              checked={selectedRadio === 'option3'}
              onChange={(e) => setSelectedRadio(e.target.value)}
            />
            <Radio label="Disabled" disabled />
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Toggle Switches</h3>
          <div className="space-y-12">
            <Toggle label="Enable notifications" />
            <Toggle label="Dark mode" defaultChecked />
            <Toggle label="Disabled toggle" disabled />
          </div>
        </div>
      </div>
    </section>
  )
}
