import { useState } from 'react'
import { Bell, Heart, Star, ShoppingCart, ArrowRight, Check, Zap, Shield, Globe } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useColor } from '@/context/ColorContext'

export function ComponentPreview() {
  const { brandHex, hue, saturation, lightness, palette } = useColor()
  const [liked, setLiked] = useState(false)
  const [notif, setNotif] = useState(true)

  const lightBrand = palette['100']
  const darkBrand = palette['700']

  return (
    <Card id="preview" className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Component Preview</CardTitle>
        <CardDescription>Live components using your brand color</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">

        {/* Buttons row */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Buttons</p>
          <div className="flex flex-wrap gap-2">
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white shadow-sm transition-all hover:opacity-90 hover:shadow active:scale-95"
              style={{ background: brandHex }}
            >
              Primary
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium border transition-all hover:opacity-80 active:scale-95"
              style={{ borderColor: brandHex, color: brandHex, background: 'transparent' }}
            >
              Outline
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80 active:scale-95"
              style={{ background: lightBrand, color: darkBrand }}
            >
              Subtle
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all hover:opacity-90 active:scale-95"
              style={{ background: brandHex, color: '#fff' }}
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Badges</p>
          <div className="flex flex-wrap gap-2">
            {['New', 'Pro', 'Beta', 'Sale', 'Hot'].map((label, i) => (
              <span
                key={label}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={i % 2 === 0
                  ? { background: brandHex, color: '#fff' }
                  : { background: lightBrand, color: darkBrand }
                }
              >
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* Form elements */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Form Elements</p>
          <div className="space-y-2.5">
            <input
              type="text"
              placeholder="Enter your email address..."
              className="w-full h-9 px-3 rounded-lg border border-border text-sm bg-background placeholder:text-muted-foreground outline-none transition-all"
              style={{ '--tw-ring-color': brandHex }}
              onFocus={e => e.target.style.borderColor = brandHex}
              onBlur={e => e.target.style.borderColor = ''}
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="First name"
                className="flex-1 h-9 px-3 rounded-lg border border-border text-sm bg-background outline-none"
                onFocus={e => e.target.style.borderColor = brandHex}
                onBlur={e => e.target.style.borderColor = ''}
              />
              <input
                type="text"
                placeholder="Last name"
                className="flex-1 h-9 px-3 rounded-lg border border-border text-sm bg-background outline-none"
                onFocus={e => e.target.style.borderColor = brandHex}
                onBlur={e => e.target.style.borderColor = ''}
              />
            </div>
            {/* Checkbox */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className="w-4 h-4 rounded flex items-center justify-center border-2 transition-all"
                style={{ background: brandHex, borderColor: brandHex }}
              >
                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
              </div>
              <span className="text-sm">I agree to the terms and conditions</span>
            </label>
            {/* Toggle */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                className="relative w-9 h-5 rounded-full transition-all"
                style={{ background: brandHex }}
              >
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all" />
              </div>
              <span className="text-sm">Enable notifications</span>
            </label>
          </div>
        </section>

        {/* Progress */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Progress</p>
          <div className="space-y-2.5">
            {[75, 45, 90].map((val, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{['Design', 'Development', 'Testing'][i]}</span>
                  <span>{val}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${val}%`, background: brandHex }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Alert / Notification */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Alert</p>
          <div
            className="rounded-lg p-4 flex gap-3 items-start"
            style={{ background: lightBrand, borderLeft: `3px solid ${brandHex}` }}
          >
            <Zap className="w-4 h-4 mt-0.5 shrink-0" style={{ color: brandHex }} />
            <div>
              <p className="text-sm font-semibold mb-0.5" style={{ color: darkBrand }}>New feature available</p>
              <p className="text-xs" style={{ color: darkBrand, opacity: 0.8 }}>
                Color Studio now supports exporting to Figma tokens and CSS variables.
              </p>
            </div>
          </div>
        </section>

        {/* Feature cards mini */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Feature Cards</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Zap, label: 'Fast' },
              { icon: Shield, label: 'Secure' },
              { icon: Globe, label: 'Global' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="rounded-xl p-3 flex flex-col items-center gap-2 border border-border/50 hover:border-border transition-colors text-center"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: lightBrand }}
                >
                  <Icon className="w-4 h-4" style={{ color: brandHex }} />
                </div>
                <span className="text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Product card */}
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-3">Product Card</p>
          <div className="rounded-xl border border-border overflow-hidden">
            <div
              className="h-24 flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${palette['200']}, ${palette['400']})` }}
            >
              <ShoppingCart className="w-8 h-8" style={{ color: darkBrand }} />
            </div>
            <div className="p-3 bg-background">
              <div className="flex items-start justify-between mb-1">
                <p className="text-sm font-semibold">Premium Plan</p>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: lightBrand, color: darkBrand }}
                >
                  $29/mo
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Everything you need to scale your brand.</p>
              <button
                className="w-full h-8 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: brandHex }}
              >
                Get Started
              </button>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  )
}
