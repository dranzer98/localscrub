import { useEffect } from 'react'

interface JsonLdProps {
  id: string
  data: Record<string, unknown>
}

/** Injects or updates a JSON-LD script in document head for the active view. */
export function JsonLd({ id, data }: JsonLdProps) {
  const serialized = JSON.stringify(data)

  useEffect(() => {
    const scriptId = `jsonld-${id}`
    let el = document.getElementById(scriptId) as HTMLScriptElement | null
    if (!el) {
      el = document.createElement('script')
      el.type = 'application/ld+json'
      el.id = scriptId
      document.head.appendChild(el)
    }
    el.text = serialized
    return () => {
      el?.remove()
    }
  }, [id, serialized])

  return null
}
