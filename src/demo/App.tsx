import { ColorsSection } from './sections/ColorsSection'
import { TypographySection } from './sections/TypographySection'
import { ButtonsSection } from './sections/ButtonsSection'
import { FormsSection } from './sections/FormsSection'
import { DisplaySection } from './sections/DisplaySection'
import { TableSection } from './sections/TableSection'

function App() {
  return (
    <div className="min-h-screen bg-grey-50">
      {/* Header */}
      <header className="bg-black text-white py-24 px-32 sticky top-0 z-40 shadow-medium">
        <div className="max-w-xlarge mx-auto">
          <h1 className="text-h2 font-bold">Odama Design System</h1>
          <p className="text-body-small mt-8 text-grey-300">
            A modern, bold design system featuring vibrant orange accents, clean typography, and intuitive user interactions
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xlarge mx-auto px-32 py-64">
        {/* Introduction */}
        <section className="mb-64">
          <div className="bg-lumber rounded-large p-32">
            <h2 className="text-h1 font-bold mb-16">Welcome to Odama</h2>
            <p className="text-body text-grey-700 max-w-3xl">
              This design system showcases all components available in the Odama library. 
              Each component follows the design principles of bold color usage, clear hierarchy, 
              generous spacing, and intuitive interactions. Use this reference to understand 
              component variants, states, and usage patterns.
            </p>
          </div>
        </section>

        {/* Design System Sections */}
        <ColorsSection />
        <TypographySection />
        <ButtonsSection />
        <FormsSection />
        <DisplaySection />
        <TableSection />

        {/* Usage Instructions */}
        <section className="mb-64">
          <h2 className="text-h2 font-bold mb-32">Using the Library</h2>
          <div className="bg-white rounded-large p-32 border border-grey-300">
            <h3 className="text-h3 font-bold mb-16">Installation</h3>
            <div className="bg-grey-900 rounded-medium p-16 mb-24 overflow-x-auto">
              <code className="text-body-small text-white font-mono">
                npm install odama-design-system
              </code>
            </div>

            <h3 className="text-h3 font-bold mb-16">Basic Usage</h3>
            <div className="bg-grey-900 rounded-medium p-16 overflow-x-auto">
              <pre className="text-body-small text-white font-mono">
{`import { Button, Card, Input } from 'odama-design-system'
import 'odama-design-system/dist/style.css'

function MyApp() {
  return (
    <Card>
      <Input label="Email" />
      <Button variant="primary">Submit</Button>
    </Card>
  )
}`}
              </pre>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-32 px-32">
        <div className="max-w-xlarge mx-auto text-center">
          <p className="text-body-small text-grey-400">
            Odama Design System v1.0.0 • Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
