import { Copy, Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useColor } from '@/context/ColorContext'
import { hslToHex } from '@/lib/utils'
import { useState } from 'react'

function mod(n, m) {
  return ((n % m) + m) % m
}

export function HarmonyPanel() {
  const { hue, saturation, lightness, brandHex } = useColor()
  const [copied, setCopied] = useState(null)

  async function copy(hex, id) {
    await navigator.clipboard.writeText(hex)
    setCopied(id)
    setTimeout(() => setCopied(null), 1400)
  }

  const harmonies = [
    {
      name: 'Complementary',
      desc: 'Opposite on the color wheel — high contrast',
      colors: [
        { label: 'Base', h: hue, s: saturation, l: lightness },
        { label: 'Complement', h: mod(hue + 180, 360), s: saturation, l: lightness },
      ],
    },
    {
      name: 'Triadic',
      desc: 'Three colors evenly spaced — vibrant balance',
      colors: [
        { label: 'Base', h: hue, s: saturation, l: lightness },
        { label: 'Second', h: mod(hue + 120, 360), s: saturation, l: lightness },
        { label: 'Third', h: mod(hue + 240, 360), s: saturation, l: lightness },
      ],
    },
    {
      name: 'Analogous',
      desc: 'Adjacent hues — harmonious and natural',
      colors: [
        { label: '-30°', h: mod(hue - 30, 360), s: saturation, l: lightness },
        { label: 'Base', h: hue, s: saturation, l: lightness },
        { label: '+30°', h: mod(hue + 30, 360), s: saturation, l: lightness },
      ],
    },
    {
      name: 'Split Complementary',
      desc: 'Base + two colors adjacent to complement',
      colors: [
        { label: 'Base', h: hue, s: saturation, l: lightness },
        { label: 'Split 1', h: mod(hue + 150, 360), s: saturation, l: lightness },
        { label: 'Split 2', h: mod(hue + 210, 360), s: saturation, l: lightness },
      ],
    },
    {
      name: 'Tetradic',
      desc: 'Four colors in two complementary pairs',
      colors: [
        { label: 'Base', h: hue, s: saturation, l: lightness },
        { label: '+90°', h: mod(hue + 90, 360), s: saturation, l: lightness },
        { label: '+180°', h: mod(hue + 180, 360), s: saturation, l: lightness },
        { label: '+270°', h: mod(hue + 270, 360), s: saturation, l: lightness },
      ],
    },
  ]

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Color Harmony</CardTitle>
        <CardDescription>Discover harmonious color combinations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {harmonies.map((harmony) => (
          <div key={harmony.name}>
            <div className="mb-2">
              <p className="text-sm font-medium">{harmony.name}</p>
              <p className="text-xs text-muted-foreground">{harmony.desc}</p>
            </div>
            <div className="flex gap-1.5">
              {harmony.colors.map((color) => {
                const hex = hslToHex(color.h, color.s, color.l)
                const id = `${harmony.name}-${color.label}`
                return (
                  <button
                    key={color.label}
                    onClick={() => copy(hex, id)}
                    title={`${color.label}: ${hex}`}
                    className="group flex-1 rounded-lg overflow-hidden border border-border/40 hover:border-border transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div
                      className="h-10 relative flex items-center justify-center"
                      style={{ background: hex }}
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                        {copied === id
                          ? <Check className="w-3 h-3 text-white drop-shadow" />
                          : <Copy className="w-3 h-3 text-white drop-shadow" />
                        }
                      </span>
                    </div>
                    <div className="py-1 px-1 bg-background text-center">
                      <p className="text-[9px] text-muted-foreground truncate">{color.label}</p>
                      <p className="text-[8px] font-mono text-muted-foreground/70 truncate">{hex}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
