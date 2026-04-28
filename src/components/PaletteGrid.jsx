import { Check, Copy } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useColor } from '@/context/ColorContext'
import { getContrastColor } from '@/lib/utils'

const STOPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900']

export function PaletteGrid() {
  const { palette, copyColor, copied } = useColor()

  return (
    <Card id="palette" className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Generated Palette</CardTitle>
        <CardDescription>Click any swatch to copy the hex value</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Large horizontal swatches */}
        <div className="flex rounded-xl overflow-hidden shadow-sm mb-4 h-14">
          {STOPS.map((stop) => {
            const hex = palette[stop]
            return (
              <button
                key={stop}
                onClick={() => copyColor(hex, `swatch-${stop}`)}
                title={`${stop}: ${hex}`}
                className="flex-1 transition-all hover:flex-[1.5] group relative"
                style={{ background: hex }}
              >
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {copied === `swatch-${stop}`
                    ? <Check className="w-3 h-3" style={{ color: getContrastColor(hex) }} />
                    : <Copy className="w-3 h-3" style={{ color: getContrastColor(hex) }} />
                  }
                </span>
              </button>
            )
          })}
        </div>

        {/* Stop labels */}
        <div className="grid grid-cols-10 gap-0.5 mb-6">
          {STOPS.map((stop) => (
            <div key={stop} className="text-center text-[10px] text-muted-foreground font-mono">{stop}</div>
          ))}
        </div>

        {/* Individual swatch cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {STOPS.map((stop) => {
            const hex = palette[stop]
            const textColor = getContrastColor(hex)
            const id = `card-${stop}`
            return (
              <button
                key={stop}
                onClick={() => copyColor(hex, id)}
                className="group rounded-xl overflow-hidden border border-border/50 hover:border-border transition-all hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 text-left swatch-enter"
              >
                <div
                  className="h-14 w-full flex items-center justify-center"
                  style={{ background: hex }}
                >
                  <span
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: textColor }}
                  >
                    {copied === id
                      ? <Check className="w-4 h-4" />
                      : <Copy className="w-4 h-4" />
                    }
                  </span>
                </div>
                <div className="p-2 bg-background">
                  <p className="text-[11px] font-semibold leading-none mb-0.5">{stop}</p>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase truncate">{hex}</p>
                </div>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
