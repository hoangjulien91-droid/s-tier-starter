import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  children: React.ReactNode
  size?: 'page' | 'section' | 'subsection' | 'small'
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  className?: string
}

const sizeStyles = {
  page: 'text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight',
  section: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
  subsection: 'text-3xl md:text-4xl font-bold tracking-tight',
  small: 'text-2xl md:text-3xl font-bold tracking-tight',
}

/**
 * S-TIER: Unified Section Header
 * 
 * Ensures typographic consistency across the entire app.
 * NEVER use raw h1/h2/h3 tags in feature components.
 */
export function SectionHeader({
  children,
  size = 'section',
  as,
  className,
}: SectionHeaderProps) {
  const Tag = as ?? (size === 'page' ? 'h1' : size === 'section' ? 'h2' : 'h3')

  return <Tag className={cn(sizeStyles[size], className)}>{children}</Tag>
}
