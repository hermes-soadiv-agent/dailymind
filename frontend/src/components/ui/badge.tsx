import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeStyles = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
  {
    variants: {
      variant: {
        default: 'bg-accent-light text-accent',
        seed: 'bg-mood-seed/20 text-mood-seed',
        neutral: 'bg-mood-neutral/20 text-mood-neutral',
        calm: 'bg-mood-calm/20 text-mood-calm',
        happy: 'bg-mood-happy/20 text-mood-happy',
        joyful: 'bg-mood-joyful/20 text-mood-joyful',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeStyles> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeStyles({ variant }), className)} {...props} />
}