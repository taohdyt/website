import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Shared focus ring for interactive components (semantic token: ring)
export const focusRing = cn(
  'rounded-md focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
)

export const textLink = cn(
  'underline decoration-neutral-600 transition-colors hover:text-accent',
  focusRing
)
