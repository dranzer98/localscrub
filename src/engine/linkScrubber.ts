/**
 * Zero-dependency tracking-parameter stripper and share-URL canonicalizer.
 * Pure URL parsing — no network requests.
 */

export interface RemovedTag {
  name: string
  value: string
  reason: string
}

export interface ScrubbedLink {
  original: string
  clean: string
  removed: RemovedTag[]
  changed: boolean
}

export interface ParagraphScrubResult {
  text: string
  links: ScrubbedLink[]
  removedCount: number
}

/** Known trackers and why they are removed (for transparent UI). */
const TRACKING_REASONS: Record<string, string> = {
  utm_source: 'campaign source tag',
  utm_medium: 'campaign medium tag',
  utm_campaign: 'campaign name tag',
  utm_term: 'campaign keyword tag',
  utm_content: 'campaign content/A-B tag',
  utm_id: 'campaign id tag',
  utm_source_platform: 'campaign platform tag',
  fbclid: 'Facebook click id (ties the click to your account)',
  gclid: 'Google Ads click id',
  gbraid: 'Google Ads browser click id',
  wbraid: 'Google Ads web-to-app click id',
  dclid: 'DoubleClick click id',
  msclkid: 'Microsoft Ads click id',
  twclid: 'X/Twitter click id',
  ttclid: 'TikTok click id',
  li_fat_id: 'LinkedIn first-party ad tracker',
  mc_cid: 'Mailchimp campaign id',
  mc_eid: 'Mailchimp email id (identifies the recipient)',
  _hsenc: 'HubSpot email encryption token',
  _hsmi: 'HubSpot marketing id',
  hsa_cam: 'HubSpot ad campaign',
  hsa_grp: 'HubSpot ad group',
  hsa_mt: 'HubSpot match type',
  hsa_src: 'HubSpot ad source',
  hsa_ad: 'HubSpot ad id',
  hsa_acc: 'HubSpot account id',
  hsa_net: 'HubSpot ad network',
  hsa_kw: 'HubSpot keyword',
  hsa_tgt: 'HubSpot target',
  hsa_ver: 'HubSpot version',
  igshid: 'identifies your Instagram account on shared links',
  igsh: 'Instagram share hash',
  si: 'YouTube / Spotify share id (can tie the link to a session)',
  feature: 'YouTube feature / share surface tag',
  pp: 'YouTube partner / share tag',
  ref: 'referrer or affiliate ref tag',
  ref_: 'referrer tag',
  referrer: 'referrer tag',
  source: 'generic source tag',
  src: 'generic source tag',
  tag: 'Amazon / affiliate tag',
  ascsubtag: 'Amazon associate subtag',
  linkCode: 'Amazon link code',
  creative: 'Amazon creative id',
  creativeASIN: 'Amazon creative ASIN',
  camp: 'Amazon campaign id',
  smile: 'Amazon Smile redirect flag',
  th: 'Amazon thumbnail variant',
  psc: 'Amazon product search context',
  keywords: 'Amazon search keywords dump',
  sprefix: 'Amazon search prefix',
  crid: 'Amazon creative id',
  s: 'Amazon / store session-ish param (often tracking)',
  spm: 'Alibaba / Taobao tracking',
  scm: 'Alibaba tracking',
  tt_from: 'TikTok share origin',
  share_app_id: 'TikTok / social share app id',
  share_link_id: 'social share link id',
  share_item_id: 'social share item id',
  u_code: 'TikTok invite / share code',
  user_id: 'often a social share identity param',
  timestamp: 'share timestamp tracker',
  mibextid: 'Meta / Messenger extension id',
  nd: 'Bitly / shortener no-decode flag',
  _openstat: 'Yandex openstat',
  yclid: 'Yandex click id',
  ymclid: 'Yandex market click id',
  ysclid: 'Yandex search click id',
  mbid: 'Apple / music share board id',
  app: 'app deep-link tracker',
  cmpid: 'generic campaign id',
  cid: 'generic campaign / click id',
  icid: 'internal campaign id',
  ncid: 'newsletter campaign id',
  pk_campaign: 'Matomo/Piwik campaign',
  pk_kwd: 'Matomo/Piwik keyword',
  pk_source: 'Matomo/Piwik source',
  mt_tok: 'Mailchimp / Mandrill token',
  vero_conv: 'Vero conversion id',
  vero_id: 'Vero subscriber id',
  mkt_tok: 'Marketo token',
  oto: 'one-time open token',
  zanpid: 'Zanox affiliate id',
  ss_source: 'Squarespace source',
  ss_campaign: 'Squarespace campaign',
  wickedid: 'Wicked Reports tracker',
  ml_subscriber: 'MailerLite subscriber',
  ml_subscriber_hash: 'MailerLite subscriber hash',
}

const TRACKING_EXACT = new Set(Object.keys(TRACKING_REASONS))

const TRACKING_PREFIXES = ['utm_', 'hsa_', 'pk_', 'mt_', 'vero_', 'ss_', 'spm', 'scm_']

const URL_IN_TEXT =
  /\bhttps?:\/\/[^\s<>"')\]]+/gi

function reasonFor(name: string): string {
  if (TRACKING_REASONS[name]) return TRACKING_REASONS[name]
  if (name.startsWith('utm_')) return 'UTM campaign tag'
  if (name.startsWith('hsa_')) return 'HubSpot ad tag'
  if (name.startsWith('pk_')) return 'Matomo/Piwik campaign tag'
  return 'known tracking or share-identity parameter'
}

function isTrackingParam(name: string): boolean {
  const lower = name.toLowerCase()
  if (TRACKING_EXACT.has(lower)) return true
  return TRACKING_PREFIXES.some((p) => lower.startsWith(p))
}

function stripTrailingPunctuation(raw: string): { url: string; trailing: string } {
  let url = raw
  let trailing = ''
  while (/[.,;:!?)]$/.test(url)) {
    trailing = url.slice(-1) + trailing
    url = url.slice(0, -1)
  }
  return { url, trailing }
}

function amazonCanonical(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '')
  if (!/(^|\.)amazon\./i.test(host) && !/(^|\.)amzn\./i.test(host)) return null

  const dp = url.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?]|$)/i)
  const asin = dp?.[1]?.toUpperCase()
  if (asin) {
    const clean = new URL(url.origin)
    clean.pathname = `/dp/${asin}`
    return clean.toString()
  }
  return null
}

function youtubeCanonical(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase()
  let id: string | null = null

  if (host === 'youtu.be') {
    id = url.pathname.split('/').filter(Boolean)[0] ?? null
  } else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    if (url.pathname === '/watch') id = url.searchParams.get('v')
    else if (url.pathname.startsWith('/shorts/')) id = url.pathname.split('/')[2] ?? null
    else if (url.pathname.startsWith('/embed/')) id = url.pathname.split('/')[2] ?? null
  }

  if (!id) return null
  const clean = new URL('https://www.youtube.com/watch')
  clean.searchParams.set('v', id)
  // Preserve timestamp if present and meaningful.
  const t = url.searchParams.get('t') || url.searchParams.get('start')
  if (t && /^\d/.test(t)) clean.searchParams.set('t', t)
  return clean.toString()
}

function redditCanonical(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase()
  if (host !== 'reddit.com' && host !== 'old.reddit.com' && host !== 'new.reddit.com') return null
  const m = url.pathname.match(/^(\/r\/[^/]+\/comments\/[^/]+(?:\/[^/]*)?)/i)
  if (!m) return null
  const clean = new URL('https://www.reddit.com')
  clean.pathname = m[1].replace(/\/$/, '')
  return clean.toString()
}

function tiktokCanonical(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase()
  if (!host.endsWith('tiktok.com')) return null
  const m = url.pathname.match(/^(\/@[^/]+\/video\/\d+)/i)
  if (!m) return null
  const clean = new URL('https://www.tiktok.com')
  clean.pathname = m[1]
  return clean.toString()
}

function xCanonical(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase()
  if (host !== 'x.com' && host !== 'twitter.com' && host !== 'mobile.twitter.com') return null
  const m = url.pathname.match(/^(\/[^/]+\/status\/\d+)/i)
  if (!m) return null
  const clean = new URL('https://x.com')
  clean.pathname = m[1]
  return clean.toString()
}

function applyCanonical(url: URL): { href: string; note?: RemovedTag } | null {
  const handlers = [amazonCanonical, youtubeCanonical, redditCanonical, tiktokCanonical, xCanonical]
  for (const fn of handlers) {
    const next = fn(url)
    if (next && next !== url.toString()) {
      return {
        href: next,
        note: {
          name: 'share-path',
          value: url.pathname + url.search,
          reason: `collapsed ${url.hostname} share URL to a clean canonical link`,
        },
      }
    }
  }
  return null
}

/** Scrub a single URL string. Returns the original string if it is not a valid http(s) URL. */
export function scrubLink(rawInput: string): ScrubbedLink {
  const trimmed = rawInput.trim()
  const removed: RemovedTag[] = []

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return { original: trimmed, clean: trimmed, removed, changed: false }
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { original: trimmed, clean: trimmed, removed, changed: false }
  }

  const canonical = applyCanonical(parsed)
  if (canonical) {
    try {
      parsed = new URL(canonical.href)
      if (canonical.note) removed.push(canonical.note)
    } catch {
      /* keep previous */
    }
  }

  const kept = new URLSearchParams()
  for (const [name, value] of parsed.searchParams.entries()) {
    if (isTrackingParam(name)) {
      removed.push({ name, value, reason: reasonFor(name.toLowerCase()) })
    } else {
      kept.append(name, value)
    }
  }

  parsed.search = kept.toString() ? `?${kept.toString()}` : ''
  // Drop hash trackers like #:~:text= that sometimes carry share junk; keep meaningful hashes.
  if (parsed.hash && /utm_|fbclid|gclid|igsh/i.test(parsed.hash)) {
    removed.push({
      name: 'hash',
      value: parsed.hash,
      reason: 'tracking fragment in URL hash',
    })
    parsed.hash = ''
  }

  const clean = parsed.toString()
  return {
    original: trimmed,
    clean,
    removed,
    changed: clean !== trimmed || removed.length > 0,
  }
}

/** Replace every http(s) URL in a paragraph with its scrubbed form. */
export function scrubLinksInText(text: string): ParagraphScrubResult {
  const links: ScrubbedLink[] = []
  let removedCount = 0

  const out = text.replace(URL_IN_TEXT, (match) => {
    const { url, trailing } = stripTrailingPunctuation(match)
    const scrubbed = scrubLink(url)
    links.push(scrubbed)
    removedCount += scrubbed.removed.length
    return scrubbed.clean + trailing
  })

  return { text: out, links, removedCount }
}
