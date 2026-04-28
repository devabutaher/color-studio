import { cn } from '@/lib/utils'

export function Slider({ className, value, onChange, min = 0, max = 100, step = 1, label, showValue = true, ...props }) {
  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm text-muted-foreground font-medium">{label}</span>}
          {showValue && (
            <span className="text-sm font-mono font-medium tabular-nums">{value}</span>
          )}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className="w-full cursor-pointer"
        {...props}
      />
    </div>
  )
}
