import React from 'react'
import { Heading, Text } from '../../components/Typography'

export const TypographySection: React.FC = () => {
  return (
    <section className="mb-64">
      <h2 className="text-h2 font-bold mb-32">Typography</h2>
      
      <div className="space-y-24">
        <div>
          <div className="text-body-small text-middle-grey mb-8">Hero (72px, Bold)</div>
          <Heading level="hero">The quick brown fox</Heading>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">H1 (48px, Bold)</div>
          <Heading level="h1">The quick brown fox jumps</Heading>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">H2 (36px, Bold)</div>
          <Heading level="h2">The quick brown fox jumps over</Heading>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">H3 (24px, Bold)</div>
          <Heading level="h3">The quick brown fox jumps over the lazy dog</Heading>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">H4 (20px, Semibold)</div>
          <Heading level="h4">The quick brown fox jumps over the lazy dog</Heading>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">Body (16px, Regular)</div>
          <Text>The quick brown fox jumps over the lazy dog. This is the standard body text used throughout the design system for most content.</Text>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">Body Small (14px, Regular)</div>
          <Text variant="body-small">The quick brown fox jumps over the lazy dog. This is used for secondary text and smaller labels.</Text>
        </div>
        
        <div>
          <div className="text-body-small text-middle-grey mb-8">Caption (12px, Regular)</div>
          <Text variant="caption">The quick brown fox jumps over the lazy dog. Used for micro copy and metadata.</Text>
        </div>
      </div>
    </section>
  )
}
