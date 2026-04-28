import { Moon, Sun, Palette, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useColor } from '@/context/ColorContext'

export function Header() {
  const { darkMode, setDarkMode, brandHex } = useColor()

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shadow-sm"
            style={{ background: brandHex }}
          >
            <Palette className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-base tracking-tight">Color Studio</span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {['Palette', 'Preview', 'Export'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-full"
            aria-label="Toggle dark mode"
          >
            {darkMode
              ? <Sun className="w-4 h-4" />
              : <Moon className="w-4 h-4" />
            }
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 hidden sm:flex">
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
