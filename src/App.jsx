import { ColorProvider } from '@/context/ColorContext'
import { Header } from '@/components/Header'
import { ColorControls } from '@/components/ColorControls'
import { PaletteGrid } from '@/components/PaletteGrid'
import { ComponentPreview } from '@/components/ComponentPreview'
import { ExportPanel } from '@/components/ExportPanel'
import { ContrastChecker } from '@/components/ContrastChecker'
import { HarmonyPanel } from '@/components/HarmonyPanel'

function AppInner() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <div className="border-b bg-gradient-to-br from-background via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Live Color Customization
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Build your{' '}
            <span className="gradient-text">color system</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Design, preview, and export a complete color palette with palette generation, harmony analysis, and accessibility checks.
          </p>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">

          {/* Left sidebar — controls */}
          <aside className="space-y-4">
            <ColorControls />
            <ContrastChecker />
            <ExportPanel />
          </aside>

          {/* Right — palette + preview + harmony */}
          <div className="space-y-6">
            <PaletteGrid />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ComponentPreview />
              <HarmonyPanel />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>Color Studio — Built with React, Vite, Tailwind CSS & shadcn/ui</p>
          <p>Drag the sliders or pick a preset to get started</p>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ColorProvider>
      <AppInner />
    </ColorProvider>
  )
}
