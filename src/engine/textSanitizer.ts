/**
 * Deterministic, reversible PII / secret masking for logs, CSVs, and AI prompts.
 * Pure client-side — mapping tables live only in caller memory.
 */

export type SecretKind =
  | 'EMAIL'
  | 'PHONE'
  | 'IP'
  | 'SSN'
  | 'CARD'
  | 'API_KEY'
  | 'URL'
  | 'REDACTED'

export interface MaskHit {
  kind: SecretKind
  token: string
  original: string
  index: number
}

export interface SanitizeResult {
  sanitized: string
  hits: MaskHit[]
  counts: Partial<Record<SecretKind, number>>
  /** token → original (for re-hydration) */
  map: Record<string, string>
}

interface PatternDef {
  kind: Exclude<SecretKind, 'REDACTED'>
  re: RegExp
  validate?: (raw: string) => boolean
}

function luhnOk(digits: string): boolean {
  if (digits.length < 13 || digits.length > 19) return false
  let sum = 0
  let alt = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48
    if (alt) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}

const PATTERNS: PatternDef[] = [
  {
    kind: 'API_KEY',
    re: /\b(?:sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9\-._~+/]+=*)\b/g,
  },
  {
    kind: 'EMAIL',
    re: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
  },
  {
    kind: 'URL',
    re: /\bhttps?:\/\/[^\s<>"')\]]+/gi,
  },
  {
    kind: 'SSN',
    re: /\b(?!000|666|9\d{2})\d{3}[-\s]?(?!00)\d{2}[-\s]?(?!0000)\d{4}\b/g,
  },
  {
    kind: 'CARD',
    re: /\b(?:\d[ -]*?){13,19}\b/g,
    validate: (raw) => luhnOk(raw.replace(/\D/g, '')),
  },
  {
    kind: 'PHONE',
    re: /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g,
    validate: (raw) => {
      const digits = raw.replace(/\D/g, '')
      return digits.length === 10 || digits.length === 11
    },
  },
  {
    kind: 'IP',
    re: /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g,
  },
]

interface Span {
  start: number
  end: number
  kind: SecretKind
  original: string
}

function collectSpans(text: string, customWords: string[]): Span[] {
  const spans: Span[] = []
  const occupied: [number, number][] = []

  const overlaps = (start: number, end: number) =>
    occupied.some(([a, b]) => start < b && end > a)

  const add = (span: Span) => {
    if (span.end <= span.start) return
    if (overlaps(span.start, span.end)) return
    spans.push(span)
    occupied.push([span.start, span.end])
  }

  for (const word of customWords) {
    const needle = word.trim()
    if (needle.length < 2) continue
    const lower = text.toLowerCase()
    const target = needle.toLowerCase()
    let from = 0
    while (from < lower.length) {
      const idx = lower.indexOf(target, from)
      if (idx === -1) break
      add({
        start: idx,
        end: idx + needle.length,
        kind: 'REDACTED',
        original: text.slice(idx, idx + needle.length),
      })
      from = idx + needle.length
    }
  }

  for (const { kind, re, validate } of PATTERNS) {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      const original = m[0]
      if (validate && !validate(original)) continue
      add({
        start: m.index,
        end: m.index + original.length,
        kind,
        original,
      })
    }
  }

  spans.sort((a, b) => a.start - b.start || b.end - a.end)
  return spans
}

export function sanitizeText(input: string, customWordsCsv = ''): SanitizeResult {
  const customWords = customWordsCsv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const spans = collectSpans(input, customWords)
  const counters: Partial<Record<SecretKind, number>> = {}
  const valueToToken = new Map<string, string>()
  const map: Record<string, string> = {}
  const hits: MaskHit[] = []

  let out = ''
  let cursor = 0

  for (const span of spans) {
    if (span.start < cursor) continue
    out += input.slice(cursor, span.start)

    const key = `${span.kind}::${span.original}`
    let token = valueToToken.get(key)
    if (!token) {
      const n = (counters[span.kind] ?? 0) + 1
      counters[span.kind] = n
      token = `[${span.kind}_${n}]`
      valueToToken.set(key, token)
      map[token] = span.original
    }

    hits.push({
      kind: span.kind,
      token,
      original: span.original,
      index: span.start,
    })
    out += token
    cursor = span.end
  }

  out += input.slice(cursor)

  return { sanitized: out, hits, counts: counters, map }
}

/** Replace tokens from a prior sanitize map back into an AI response. */
export function rehydrateText(input: string, map: Record<string, string>): string {
  const tokens = Object.keys(map).sort((a, b) => b.length - a.length)
  if (!tokens.length) return input
  let out = input
  for (const token of tokens) {
    const value = map[token]
    if (!value) continue
    out = out.split(token).join(value)
  }
  return out
}

export function summarizeCounts(counts: Partial<Record<SecretKind, number>>): string {
  const labels: Record<SecretKind, string> = {
    EMAIL: 'emails',
    PHONE: 'phones',
    IP: 'IPs',
    SSN: 'SSNs',
    CARD: 'cards',
    API_KEY: 'API keys',
    URL: 'URLs',
    REDACTED: 'custom terms',
  }
  const parts = (Object.keys(counts) as SecretKind[])
    .filter((k) => (counts[k] ?? 0) > 0)
    .map((k) => `${counts[k]} ${labels[k]}`)
  if (!parts.length) return 'No secrets detected'
  return `Masked ${parts.join(', ')}`
}
