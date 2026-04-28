import { useState } from 'react'
import { cn } from '@/lib/utils'

export function Tooltip({ children, content, className }) {
  const [visible, setVisible] = useState(false)

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          className={cn(
            'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap z-50',
            'bg-foreground text-background shadow-md',
            'animate-in fade-in-0 zoom-in-95',
            className
          )}
        >
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-foreground" />
        </div>
      )}
    </div>
  )
}
