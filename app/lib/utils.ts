import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Shared focus ring for interactive components. It uses the ring color token.
export const focusRing = cn(
  'rounded-md focus-visible:ring-2 focus-visible:outline-none',
  'focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
)

export const textLink = cn(
  'underline decoration-neutral-600 transition-colors hover:text-accent',
  focusRing,
)

export const pageHeading =
  'text-2xl leading-[1.1] font-medium tracking-tight text-balance text-white'

export const safeAreaBottom = 'pb-[max(1rem,env(safe-area-inset-bottom))]'
