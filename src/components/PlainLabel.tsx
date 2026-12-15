import type { ReactNode } from 'react'

/** Visible plain-language label with the technical term in a native tooltip. */
export function PlainLabel({
  children,
  tech,
  className = '',
}: {
  children: ReactNode
  tech: string
  className?: string
}) {
  return (
    <span className={className} title={tech}>
      {children}
      <span className="sr-only"> ({tech})</span>
    </span>
  )
}
