import { useState } from 'react'
import { Check, Copy, Code, FileJson, Figma } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useColor } from '@/context/ColorContext'

const TABS = [
  { id: 'css', label: 'CSS Variables', icon: Code },
  { id: 'tailwind', label: 'Tailwind', icon: FileJson },
  { id: 'tokens', label: 'Design Tokens', icon: Figma },
]

function useCssExport({ hue, saturation, lightness, palette }) {
  return `:root {
  /* Brand */
  --brand: hsl(${hue}, ${saturation}%, ${lightness}%);
  --brand-light: hsl(${hue}, ${saturation}%, 92%);
  --brand-dark: hsl(${hue}, ${saturation}%, 35%);

  /* Palette */
  --color-50: ${palette['50']};
  --color-100: ${palette['100']};
  --color-200: ${palette['200']};
  --color-300: ${palette['300']};
  --color-400: ${palette['400']};
  --color-500: ${palette['500']};
  --color-600: ${palette['600']};
  --color-700: ${palette['700']};
  --color-800: ${palette['800']};
  --color-900: ${palette['900']};

  /* Shadcn UI */
  --primary: ${hue} ${saturation}% ${lightness}%;
  --primary-foreground: 0 0% 100%;
  --ring: ${hue} ${saturation}% ${lightness}%;
}`
}

function useTailwindExport({ hue, saturation, palette }) {
  const name = 'brand'
  return `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        ${name}: {
          50:  '${palette['50']}',
          100: '${palette['100']}',
          200: '${palette['200']}',
          300: '${palette['300']}',
          400: '${palette['400']}',
          500: '${palette['500']}',
          600: '${palette['600']}',
          700: '${palette['700']}',
          800: '${palette['800']}',
          900: '${palette['900']}',
        },
      },
    },
  },
}`
}

function useTokensExport({ hue, saturation, lightness, palette }) {
  const tokens = {
    brand: {
      hue: { value: hue, type: 'other' },
      saturation: { value: `${saturation}%`, type: 'other' },
      lightness: { value: `${lightness}%`, type: 'other' },
    },
    palette: Object.fromEntries(
      Object.entries(palette).map(([stop, hex]) => [
        stop, { value: hex, type: 'color' }
      ])
    ),
  }
  return JSON.stringify(tokens, null, 2)
}

export function ExportPanel() {
  const { hue, saturation, lightness, palette } = useColor()
  const [activeTab, setActiveTab] = useState('css')
  const [copied, setCopied] = useState(false)

  const outputs = {
    css: useCssExport({ hue, saturation, lightness, palette }),
    tailwind: useTailwindExport({ hue, saturation, palette }),
    tokens: useTokensExport({ hue, saturation, lightness, palette }),
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(outputs[activeTab])
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <Card id="export" className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Export</CardTitle>
        <CardDescription>Copy your color system in different formats</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">

        {/* Tab switcher */}
        <div className="flex gap-1 p-1 bg-muted rounded-lg">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-all ${
                activeTab === id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Code block */}
        <div className="relative">
          <pre className="bg-muted/60 rounded-xl p-4 text-xs font-mono leading-relaxed overflow-auto max-h-64 scrollbar-thin border border-border/50">
            <code>{outputs[activeTab]}</code>
          </pre>
          <Button
            size="sm"
            variant="secondary"
            className="absolute top-2 right-2 h-7 px-2 text-xs gap-1"
            onClick={handleCopy}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>

        {/* Quick color hex row */}
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2">Quick Reference</p>
          <div className="grid grid-cols-5 gap-1.5">
            {['50', '200', '500', '700', '900'].map(stop => (
              <button
                key={stop}
                onClick={() => navigator.clipboard.writeText(palette[stop])}
                title={`Copy ${palette[stop]}`}
                className="group flex flex-col items-center gap-1"
              >
                <div
                  className="w-full h-6 rounded-md transition-transform group-hover:scale-105"
                  style={{ background: palette[stop] }}
                />
                <span className="text-[9px] font-mono text-muted-foreground">{stop}</span>
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
