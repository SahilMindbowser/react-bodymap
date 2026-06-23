import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BodyMapFrameProps {
  variant: 'thumbnail' | 'preview'
  className?: string
  children: ReactNode
}

export function BodyMapFrame({ variant, className, children }: BodyMapFrameProps) {
  if (variant === 'thumbnail') {
    return (
      <div
        className={cn(
          'flex h-44 w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-slate-50 to-slate-100',
          className,
        )}
      >
        <div className="h-[150px] w-[72px] shrink-0">{children}</div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex min-h-[520px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100 py-6',
        className,
      )}
    >
      <div className="h-[480px] w-full max-w-[280px]">{children}</div>
    </div>
  )
}
