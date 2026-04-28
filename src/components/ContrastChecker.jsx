import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useColor } from '@/context/ColorContext'

function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const toLinear = c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1)
  const l2 = getLuminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function RatingBadge({ ratio, level }) {
  const passes = level === 'AA' ? ratio >= 4.5 : ratio >= 7
  const passesMedium = level === 'AA' && ratio >= 3
  const icon = passes
    ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
    : passesMedium
    ? <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
    : <XCircle className="w-3.5 h-3.5 text-red-500" />
  const label = passes ? 'Pass' : passesMedium ? 'Large only' : 'Fail'
  const color = passes ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400'
    : passesMedium ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400'
    : 'text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400'
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${color}`}>
      {icon} {level}: {label}
    </span>
  )
}

const TEST_PAIRS = [
  { bg: '#ffffff', fgKey: '500', label: 'White bg + 500' },
  { bg: '#ffffff', fgKey: '700', label: 'White bg + 700' },
  { bg: '#1a1a2e', fgKey: '300', label: 'Dark bg + 300' },
  { bg: '#1a1a2e', fgKey: '200', label: 'Dark bg + 200' },
]

export function ContrastChecker() {
  const { palette, brandHex } = useColor()

  const pairs = TEST_PAIRS.map(({ bg, fgKey, label }) => {
    const fg = palette[fgKey]
    const ratio = getContrastRatio(bg, fg)
    return { bg, fg, label, ratio: Math.round(ratio * 10) / 10 }
  })

  // White text on brand
  const brandWhiteRatio = Math.round(getContrastRatio(brandHex, '#ffffff') * 10) / 10
  // Black text on brand
  const brandBlackRatio = Math.round(getContrastRatio(brandHex, '#1a1a1a') * 10) / 10

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Contrast Checker</CardTitle>
        <CardDescription>WCAG 2.1 accessibility compliance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">

        {/* Brand color with white/black text */}
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2.5">On brand color</p>
          <div className="grid grid-cols-2 gap-2">
            <div
              className="rounded-xl p-3 flex flex-col gap-2"
              style={{ background: brandHex }}
            >
              <p className="text-xs font-semibold text-white">White text</p>
              <p className="text-[11px] text-white/80">The quick brown fox</p>
              <div className="flex flex-col gap-1 mt-1">
                <RatingBadge ratio={brandWhiteRatio} level="AA" />
                <RatingBadge ratio={brandWhiteRatio} level="AAA" />
              </div>
              <p className="text-[10px] text-white/70 font-mono">{brandWhiteRatio}:1</p>
            </div>
            <div
              className="rounded-xl p-3 flex flex-col gap-2"
              style={{ background: brandHex }}
            >
              <p className="text-xs font-semibold text-gray-900">Black text</p>
              <p className="text-[11px] text-gray-800">The quick brown fox</p>
              <div className="flex flex-col gap-1 mt-1">
                <RatingBadge ratio={brandBlackRatio} level="AA" />
                <RatingBadge ratio={brandBlackRatio} level="AAA" />
              </div>
              <p className="text-[10px] text-gray-700 font-mono">{brandBlackRatio}:1</p>
            </div>
          </div>
        </div>

        {/* Palette pairs */}
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2.5">Palette pairs</p>
          <div className="space-y-2">
            {pairs.map(({ bg, fg, label, ratio }) => (
              <div key={label} className="flex items-center gap-3 p-2.5 rounded-lg border border-border/50">
                {/* Preview pill */}
                <div
                  className="w-20 h-7 rounded-md flex items-center justify-center shrink-0 text-[10px] font-medium"
                  style={{ background: bg, color: fg, border: '1px solid #e5e7eb' }}
                >
                  Aa
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium mb-1 truncate">{label}</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <RatingBadge ratio={ratio} level="AA" />
                    <span className="text-[10px] font-mono text-muted-foreground">{ratio}:1</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
