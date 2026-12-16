/**
 * In-memory handoff between routes for Ctrl+V paste on the homepage.
 * Cleared when consumed or when the tab unloads — never persisted.
 */

export type ImageHandoff = { kind: 'image'; file: File }
export type TextHandoff = { kind: 'text'; text: string }
export type ClipboardHandoff = ImageHandoff | TextHandoff

let pending: ClipboardHandoff | null = null

export function stashClipboardHandoff(value: ClipboardHandoff): void {
  pending = value
}

export function takeClipboardHandoff(kind?: ClipboardHandoff['kind']): ClipboardHandoff | null {
  if (!pending) return null
  if (kind && pending.kind !== kind) return null
  const value = pending
  pending = null
  return value
}

export function peekClipboardHandoff(): ClipboardHandoff | null {
  return pending
}
