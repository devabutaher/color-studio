import { createContext, useContext, useState, useEffect } from 'react'
import { hexToHsl, hslToHex, generatePalette } from '@/lib/utils'

const ColorContext = createContext(null)

export function ColorProvider({ children }) {
  const [hue, setHue] = useState(262)
  const [saturation, setSaturation] = useState(83)
  const [lightness, setLightness] = useState(58)
  const [darkMode, setDarkMode] = useState(false)
  const [copied, setCopied] = useState(null)

  const brandHex = hslToHex(hue, saturation, lightness)
  const palette = generatePalette(hue, saturation, lightness)

  // Apply CSS variables to :root
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--brand-h', hue)
    root.style.setProperty('--brand-s', `${saturation}%`)
    root.style.setProperty('--brand-l', `${lightness}%`)
    root.style.setProperty('--primary', `${hue} ${saturation}% ${lightness}%`)
    root.style.setProperty('--ring', `${hue} ${saturation}% ${lightness}%`)

    // Dark mode adjustments
    if (darkMode) {
      const darkL = Math.min(lightness + 5, 70)
      root.style.setProperty('--primary', `${hue} ${saturation}% ${darkL}%`)
    }
  }, [hue, saturation, lightness, darkMode])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [darkMode])

  function applyFromHex(hex) {
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) return
    const { h, s, l } = hexToHsl(hex)
    setHue(h)
    setSaturation(s)
    setLightness(l)
  }

  async function copyColor(text, id) {
    await navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <ColorContext.Provider
      value={{
        hue, setHue,
        saturation, setSaturation,
        lightness, setLightness,
        darkMode, setDarkMode,
        brandHex, palette,
        applyFromHex, copyColor, copied,
      }}
    >
      {children}
    </ColorContext.Provider>
  )
}

export function useColor() {
  const ctx = useContext(ColorContext)
  if (!ctx) throw new Error('useColor must be used within ColorProvider')
  return ctx
}
