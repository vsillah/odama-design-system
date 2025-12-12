import React from 'react'
import { Card } from '../../components/Card'
import { Badge } from '../../components/Badge'
import { Avatar, AvatarGroup } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { Tooltip } from '../../components/Tooltip'

export const DisplaySection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Display Components</h2>
      
      <div className="space-y-32">
        <div>
          <h3 className="text-h4 font-semibold mb-16">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <Card>
              <h4 className="text-h4 font-semibold mb-8">Basic Card</h4>
              <p className="text-body-small text-middle-grey">
                This is a basic card with shadow and border.
              </p>
            </Card>
            
            <Card hoverable>
              <h4 className="text-h4 font-semibold mb-8">Hoverable Card</h4>
              <p className="text-body-small text-middle-grey">
                Hover over this card to see the elevation effect.
              </p>
            </Card>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Badges</h3>
          <div className="flex flex-wrap gap-12">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Avatars</h3>
          <div className="space-y-16">
            <div>
              <h4 className="text-body-small font-semibold mb-12">Sizes</h4>
              <div className="flex flex-wrap items-end gap-16">
                <Avatar size="small" src="https://i.pravatar.cc/150?img=1" alt="User 1" />
                <Avatar size="medium" src="https://i.pravatar.cc/150?img=2" alt="User 2" />
                <Avatar size="large" src="https://i.pravatar.cc/150?img=3" alt="User 3" />
                <Avatar size="xlarge" src="https://i.pravatar.cc/150?img=4" alt="User 4" />
              </div>
            </div>
            
            <div>
              <h4 className="text-body-small font-semibold mb-12">Avatar Group</h4>
              <AvatarGroup max={4}>
                <Avatar src="https://i.pravatar.cc/150?img=5" alt="User 5" />
                <Avatar src="https://i.pravatar.cc/150?img=6" alt="User 6" />
                <Avatar src="https://i.pravatar.cc/150?img=7" alt="User 7" />
                <Avatar src="https://i.pravatar.cc/150?img=8" alt="User 8" />
                <Avatar src="https://i.pravatar.cc/150?img=9" alt="User 9" />
                <Avatar src="https://i.pravatar.cc/150?img=10" alt="User 10" />
              </AvatarGroup>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Modal</h3>
          <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
          
          <Modal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)}
            title="Example Modal"
          >
            <p className="text-body mb-24">
              This is a modal dialog with overlay and backdrop blur. It demonstrates
              the modal component from the Odama Design System.
            </p>
            <div className="flex gap-12 justify-end">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>Confirm</Button>
            </div>
          </Modal>
        </div>
        
        <div>
          <h3 className="text-h4 font-semibold mb-16">Tooltips</h3>
          <div className="flex flex-wrap gap-16">
            <Tooltip content="Tooltip on top" position="top">
              <Button variant="secondary">Hover me (top)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on bottom" position="bottom">
              <Button variant="secondary">Hover me (bottom)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on left" position="left">
              <Button variant="secondary">Hover me (left)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on right" position="right">
              <Button variant="secondary">Hover me (right)</Button>
            </Tooltip>
          </div>
        </div>
      </div>
    </section>
  )
}
