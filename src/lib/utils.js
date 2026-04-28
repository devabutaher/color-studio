import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Convert hex color to HSL values
 */
export function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2

  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

/**
 * Convert HSL to hex
 */
export function hslToHex(h, s, l) {
  s /= 100
  l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

/**
 * Generate a palette from a base hue
 */
export function generatePalette(h, s, l) {
  return {
    50:  hslToHex(h, Math.min(s, 40), 97),
    100: hslToHex(h, Math.min(s, 50), 92),
    200: hslToHex(h, Math.min(s, 60), 82),
    300: hslToHex(h, s, 70),
    400: hslToHex(h, s, 60),
    500: hslToHex(h, s, l),
    600: hslToHex(h, Math.min(s + 5, 100), Math.max(l - 10, 10)),
    700: hslToHex(h, Math.min(s + 8, 100), Math.max(l - 20, 5)),
    800: hslToHex(h, Math.min(s + 10, 100), Math.max(l - 30, 5)),
    900: hslToHex(h, Math.min(s + 12, 100), Math.max(l - 40, 3)),
  }
}

/**
 * Get contrast ratio (WCAG) — returns 'white' or 'black' based on background
 */
export function getContrastColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#1a1a2e' : '#ffffff'
}

export function copyToClipboard(text) {
  return navigator.clipboard.writeText(text)
}

/**
 * Named preset themes
 */
export const PRESETS = [
  { name: 'Violet', h: 262, s: 83, l: 58 },
  { name: 'Rose', h: 346, s: 77, l: 55 },
  { name: 'Amber', h: 38, s: 92, l: 50 },
  { name: 'Emerald', h: 158, s: 64, l: 42 },
  { name: 'Sky', h: 204, s: 94, l: 44 },
  { name: 'Indigo', h: 226, s: 70, l: 55 },
  { name: 'Fuchsia', h: 292, s: 84, l: 60 },
  { name: 'Teal', h: 173, s: 80, l: 40 },
  { name: 'Orange', h: 24, s: 95, l: 53 },
  { name: 'Slate', h: 215, s: 25, l: 47 },
]
