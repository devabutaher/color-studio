import { useState } from 'react'
import { Pipette, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useColor } from '@/context/ColorContext'
import { PRESETS, hslToHex } from '@/lib/utils'

export function ColorControls() {
  const {
    hue, setHue,
    saturation, setSaturation,
    lightness, setLightness,
    brandHex, applyFromHex,
  } = useColor()

  const [hexInput, setHexInput] = useState('')

  function handleHexSubmit(e) {
    e.preventDefault()
    const val = hexInput.startsWith('#') ? hexInput : `#${hexInput}`
    applyFromHex(val)
    setHexInput('')
  }

  function handleReset() {
    setHue(262)
    setSaturation(83)
    setLightness(58)
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Color Controls</CardTitle>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleReset} title="Reset">
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Live color swatch */}
        <div
          className="w-full h-16 rounded-lg transition-all duration-300 shadow-inner"
          style={{ background: `linear-gradient(135deg, ${brandHex}, ${hslToHex(hue, saturation, Math.max(lightness - 15, 5))})` }}
        />

        {/* HSL Sliders */}
        <div className="space-y-5">
          {/* Hue */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Hue</span>
              <span className="text-xs font-mono font-medium">{hue}°</span>
            </div>
            <div className="relative">
              <div
                className="absolute inset-0 h-1 rounded-full top-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
                }}
              />
              <input
                type="range" min={0} max={360} value={hue}
                onChange={e => setHue(Number(e.target.value))}
                className="w-full relative z-10"
                style={{ background: 'transparent' }}
              />
            </div>
          </div>

          {/* Saturation */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Saturation</span>
              <span className="text-xs font-mono font-medium">{saturation}%</span>
            </div>
            <div className="relative">
              <div
                className="absolute inset-0 h-1 rounded-full top-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  background: `linear-gradient(to right, hsl(${hue}, 0%, ${lightness}%), hsl(${hue}, 100%, ${lightness}%))`,
                }}
              />
              <input
                type="range" min={0} max={100} value={saturation}
                onChange={e => setSaturation(Number(e.target.value))}
                className="w-full relative z-10"
                style={{ background: 'transparent' }}
              />
            </div>
          </div>

          {/* Lightness */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Lightness</span>
              <span className="text-xs font-mono font-medium">{lightness}%</span>
            </div>
            <div className="relative">
              <div
                className="absolute inset-0 h-1 rounded-full top-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  background: `linear-gradient(to right, #000, hsl(${hue}, ${saturation}%, 50%), #fff)`,
                }}
              />
              <input
                type="range" min={5} max={95} value={lightness}
                onChange={e => setLightness(Number(e.target.value))}
                className="w-full relative z-10"
                style={{ background: 'transparent' }}
              />
            </div>
          </div>
        </div>

        {/* Hex Input */}
        <form onSubmit={handleHexSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <div
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-sm border border-border/60"
              style={{ background: brandHex }}
            />
            <Input
              value={hexInput}
              onChange={e => setHexInput(e.target.value)}
              placeholder={brandHex}
              className="pl-8 font-mono text-xs h-9"
              maxLength={7}
            />
          </div>
          <Button type="submit" size="sm" variant="outline" className="h-9 px-3">
            <Pipette className="w-3.5 h-3.5" />
          </Button>
        </form>

        {/* Presets */}
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Presets</p>
          <div className="grid grid-cols-5 gap-2">
            {PRESETS.map((preset) => {
              const hex = hslToHex(preset.h, preset.s, preset.l)
              const isActive = hue === preset.h && saturation === preset.s && lightness === preset.l
              return (
                <button
                  key={preset.name}
                  onClick={() => { setHue(preset.h); setSaturation(preset.s); setLightness(preset.l) }}
                  title={preset.name}
                  className={`group flex flex-col items-center gap-1 p-1.5 rounded-lg transition-all hover:bg-accent ${isActive ? 'bg-accent ring-2 ring-ring ring-offset-1' : ''}`}
                >
                  <div
                    className="w-7 h-7 rounded-full shadow-sm transition-transform group-hover:scale-110"
                    style={{ background: hex }}
                  />
                  <span className="text-[9px] text-muted-foreground leading-none">{preset.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
